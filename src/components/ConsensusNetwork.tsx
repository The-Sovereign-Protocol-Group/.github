import { useEffect, useRef, useState } from "react";

type Node = { x: number; y: number; vx: number; vy: number; hue: number; r: number };

const LINK_DIST = 150;

/**
 * Each node holds an "opinion" (a hue). Neighbours pull each other's opinion
 * closer until the whole network agrees, then it gets shaken up and starts again.
 */
export default function ConsensusNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [agreement, setAgreement] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let raf = 0;
    let nodes: Node[] = [];
    let lastReport = 0;
    let settledFor = 0;
    const mouse = { x: -999, y: -999 };

    const scatterHues = () => nodes.forEach((n) => (n.hue = 150 + Math.random() * 150));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(90, Math.max(34, (w * h) / 14000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        hue: 150 + Math.random() * 150,
        r: 1.6 + Math.random() * 2.2,
      }));
    };

    const step = () => {
      ctx.clearRect(0, 0, w, h);
      const sums = nodes.map(() => ({ s: 0, c: 0 }));

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < LINK_DIST) {
            const alpha = (1 - d / LINK_DIST) * 0.5;
            const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
            grad.addColorStop(0, `hsla(${a.hue},85%,65%,${alpha})`);
            grad.addColorStop(1, `hsla(${b.hue},85%,65%,${alpha})`);
            ctx.strokeStyle = grad;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
            sums[i].s += b.hue;
            sums[i].c++;
            sums[j].s += a.hue;
            sums[j].c++;
          }
        }
      }

      let mean = 0;
      nodes.forEach((n) => (mean += n.hue));
      mean /= nodes.length;
      let variance = 0;

      nodes.forEach((n, i) => {
        // opinion drifts toward neighbours' average
        if (sums[i].c) n.hue += (sums[i].s / sums[i].c - n.hue) * 0.012;
        // weak global pull so isolated clusters still converge eventually
        n.hue += (mean - n.hue) * 0.0015;
        variance += (n.hue - mean) ** 2;

        if (!reduce) {
          const mdx = n.x - mouse.x;
          const mdy = n.y - mouse.y;
          const md = Math.hypot(mdx, mdy);
          if (md < 120 && md > 0) {
            n.vx += (mdx / md) * 0.02;
            n.vy += (mdy / md) * 0.02;
          }
          n.x += n.vx;
          n.y += n.vy;
          n.vx *= 0.995;
          n.vy *= 0.995;
          const sp = Math.hypot(n.vx, n.vy);
          if (sp < 0.12) {
            n.vx += (Math.random() - 0.5) * 0.02;
            n.vy += (Math.random() - 0.5) * 0.02;
          }
          if (n.x < -10) n.x = w + 10;
          if (n.x > w + 10) n.x = -10;
          if (n.y < -10) n.y = h + 10;
          if (n.y > h + 10) n.y = -10;
        }

        ctx.beginPath();
        ctx.fillStyle = `hsl(${n.hue},85%,68%)`;
        ctx.shadowColor = `hsl(${n.hue},90%,60%)`;
        ctx.shadowBlur = 12;
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      const spread = Math.sqrt(variance / nodes.length);
      const pct = Math.max(0, Math.min(100, Math.round(100 - (spread / 40) * 100)));

      const now = performance.now();
      if (now - lastReport > 200) {
        lastReport = now;
        setAgreement(pct);
      }

      // once agreed, hold for a moment then shake things up again
      if (pct >= 97) {
        settledFor++;
        if (settledFor > 240) {
          scatterHues();
          settledFor = 0;
        }
      } else settledFor = 0;

      if (!reduce) raf = requestAnimationFrame(step);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -999;
    };

    resize();
    step();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const agreed = agreement >= 97;

  return (
    <>
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden />
      <div className="pointer-events-none absolute bottom-5 right-5 hidden items-center gap-3 rounded-full border border-white/10 bg-ink/70 px-4 py-2 font-mono text-xs backdrop-blur sm:flex">
        <span className="relative flex h-2 w-2">
          <span className={`absolute inline-flex h-full w-full rounded-full ${agreed ? "animate-ping-slow bg-emerald-400" : "bg-amber-400/60"}`} />
          <span className={`relative inline-flex h-2 w-2 rounded-full ${agreed ? "bg-emerald-400" : "bg-amber-400"}`} />
        </span>
        <span className="text-slate-400">network agreement</span>
        <span className={agreed ? "text-emerald-400" : "text-slate-200"}>{agreement}%</span>
      </div>
    </>
  );
}
