import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";
import ConsensusNetwork from "./ConsensusNetwork";
import { ArrowIcon, GitHubIcon, Reveal, SectionHeading } from "./ui";
import {
  DISCUSSIONS,
  EDU,
  FAQ,
  INFRA,
  NAV,
  ORG,
  PATHS,
  PILLARS,
  PRINCIPLES,
  QUICKSTART,
  REPOS,
  ROADMAP,
  STANDARDS,
  STEPS,
} from "@/data";

/* ───────────────────────── NAV ───────────────────────── */
export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 16);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open ? "border-b border-white/5 bg-ink/80 backdrop-blur-xl" : "border-b border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="flex items-center gap-2.5 font-bold text-white">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-400 to-violet-500 text-base shadow-lg shadow-emerald-500/20">
            🛡️
          </span>
          <span className="hidden sm:inline">Sovereign Protocol Group</span>
          <span className="sm:hidden">SPG</span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="rounded-lg px-3 py-2 text-sm text-slate-400 transition hover:bg-white/5 hover:text-white">
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={ORG}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-sm font-medium text-white transition hover:bg-white/10 sm:flex"
          >
            <GitHubIcon className="h-4 w-4" /> GitHub
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-white/5 px-5 pb-4 pt-2 lg:hidden">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 text-slate-300 hover:bg-white/5">
              {n.label}
            </a>
          ))}
          <a href={ORG} target="_blank" rel="noreferrer" className="mt-2 flex items-center gap-2 rounded-lg px-3 py-3 text-emerald-400">
            <GitHubIcon className="h-4 w-4" /> View on GitHub
          </a>
        </nav>
      )}
    </header>
  );
}

/* ───────────────────────── HERO ───────────────────────── */
const BADGES = [
  { label: "Open Source", value: "Always", color: "bg-emerald-500", text: "text-emerald-300" },
  { label: "Contributions", value: "Welcome", color: "bg-sky-500", text: "text-sky-300" },
  { label: "Community", value: "Driven", color: "bg-violet-500", text: "text-violet-300" },
  { label: "License", value: "Permissive & Open", color: "bg-orange-500", text: "text-orange-300" },
];

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-28">
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[120px]" />
      <div className="absolute -right-40 top-1/3 h-[500px] w-[500px] rounded-full bg-violet-600/15 blur-[120px]" />
      <div className="absolute inset-0">
        <ConsensusNetwork />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />

      <div className="relative mx-auto w-full max-w-6xl px-5 text-center">
        <a
          href={REPOS}
          target="_blank"
          rel="noreferrer"
          className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-1.5 font-mono text-xs text-emerald-300 backdrop-blur transition hover:bg-emerald-400/20"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          Building in public · See what's active
          <ArrowIcon className="h-3 w-3" />
        </a>

        <div className="animate-float mb-6 text-6xl drop-shadow-[0_0_30px_rgba(52,211,153,0.5)] sm:text-7xl">🛡️</div>

        <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
          The Sovereign
          <br />
          <span className="text-gradient">Protocol Group</span>
        </h1>

        <p className="mt-6 text-xl font-medium text-slate-200 sm:text-2xl">Consensus among builders. Sovereignty for everyone.</p>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
          An open collective of developers building <strong className="font-semibold text-slate-200">public-good infrastructure and education</strong>,
          owned by no single party and usable by all.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={REPOS}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-sky-400 px-6 py-3.5 font-semibold text-slate-900 shadow-lg shadow-emerald-500/25 transition hover:shadow-emerald-500/40 sm:w-auto"
          >
            Explore Repositories <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-1" />
          </a>
          <a
            href="#involved"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 font-semibold text-white backdrop-blur transition hover:bg-white/10 sm:w-auto"
          >
            Get Involved
          </a>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-2.5">
          {BADGES.map((b) => (
            <a
              key={b.label}
              href={ORG}
              target="_blank"
              rel="noreferrer"
              className="flex overflow-hidden rounded-md border border-white/10 text-[11px] font-bold uppercase tracking-wider transition hover:-translate-y-0.5"
            >
              <span className="bg-slate-700/70 px-3 py-1.5 text-slate-200">{b.label}</span>
              <span className={cn("px-3 py-1.5 text-white", b.color)}>{b.value}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── MARQUEE ───────────────────────── */
export function Ticker() {
  const items = ["Open", "Verifiable", "Self-hostable", "Forkable", "Community-owned", "Auditable", "Educational", "Consensus-driven", "No gatekeepers"];
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-white/5 bg-white/[0.02] py-4">
      <div className="marquee flex w-max gap-10 whitespace-nowrap font-mono text-sm uppercase tracking-widest text-slate-500">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            {t} <span className="text-emerald-500/60">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────── MISSION ───────────────────────── */
export function Mission() {
  return (
    <section id="mission" className="relative mx-auto max-w-6xl px-5 py-24 sm:py-32">
      <div className="grid items-start gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Who we are" title={<>A community that <span className="text-gradient">owns what it builds</span></>}>
            We are independent developers, researchers, and educators who believe the tools underpinning our digital lives should be{" "}
            <strong className="text-slate-200">open, verifiable, and owned by the people who use them</strong>.
          </SectionHeading>

          <Reveal delay={100}>
            <blockquote className="relative rounded-2xl border border-emerald-400/20 bg-gradient-to-br from-emerald-400/10 to-transparent p-6">
              <span className="absolute -top-4 left-5 text-5xl leading-none text-emerald-400/60">“</span>
              <p className="text-lg font-semibold leading-relaxed text-white">
                When many builders reach consensus, they can create infrastructure that no single entity controls, and that everyone can trust.
              </p>
            </blockquote>
            <p className="mt-6 leading-relaxed text-slate-400">
              Sovereignty, for us, is not isolation. It is the <em className="text-slate-200">ability to understand, run, audit, modify, and depend on the tools you use</em>,
              without asking permission from a gatekeeper.
            </p>
          </Reveal>
        </div>

        <div>
          <Reveal>
            <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-emerald-400">{"// "}Our mission</p>
            <p className="mb-8 text-2xl font-bold leading-snug text-white sm:text-3xl">
              To build open-source infrastructure and educational tools for the public, through the collective consensus of many developers.
            </p>
          </Reveal>
          <div className="grid gap-4">
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} delay={i * 120}>
                <div className={cn("card relative overflow-hidden p-6")}>
                  <div className={cn("absolute inset-0 bg-gradient-to-br to-transparent opacity-60", p.accent)} />
                  <div className="relative flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/5 text-2xl">{p.icon}</div>
                    <div>
                      <div className="mb-1 font-mono text-[11px] uppercase tracking-widest text-slate-500">Pillar {i + 1}</div>
                      <h3 className="text-lg font-bold text-white">{p.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-400">{p.text}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── PRINCIPLES ───────────────────────── */
export function Principles() {
  return (
    <section id="principles" className="relative border-t border-white/5 bg-white/[0.015] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Core principles" title="Seven ideas we refuse to compromise on" center>
          They guide every repository, every decision, and every review.
        </SectionHeading>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 90} className={i === PRINCIPLES.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""}>
              <div className="card group h-full p-6 hover:-translate-y-1">
                <div className="mb-5 flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-2xl transition group-hover:scale-110">{p.icon}</span>
                  <span className="font-mono text-sm text-slate-600">0{i + 1}</span>
                </div>
                <h3 className="text-lg font-bold text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── WHAT WE BUILD ───────────────────────── */
function BuildCard({ icon, title, sub, items, tone }: { icon: string; title: string; sub: string; items: string[][]; tone: "emerald" | "violet" }) {
  const t =
    tone === "emerald"
      ? { glow: "from-emerald-400/15", dot: "bg-emerald-400", label: "text-emerald-400" }
      : { glow: "from-violet-400/15", dot: "bg-violet-400", label: "text-violet-400" };
  return (
    <div className="card relative h-full overflow-hidden p-7 sm:p-8">
      <div className={cn("absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-to-br to-transparent blur-3xl", t.glow)} />
      <div className="relative">
        <div className="mb-5 text-4xl">{icon}</div>
        <h3 className="text-2xl font-bold text-white">{title}</h3>
        <p className="mt-2 text-slate-400">{sub}</p>
        <ul className="mt-7 space-y-4">
          {items.map(([a, b]) => (
            <li key={a} className="flex gap-3">
              <span className={cn("mt-2 h-1.5 w-1.5 shrink-0 rounded-full", t.dot)} />
              <span className="text-slate-400">
                <strong className={cn("font-semibold", t.label)}>{a}:</strong> {b}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Build() {
  return (
    <section id="build" className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
      <SectionHeading eyebrow="What we build" title={<>Infrastructure <span className="text-gradient">+</span> Education</>}>
        Two halves of the same promise: tools you can run yourself, and the knowledge to actually do it.
      </SectionHeading>

      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal>
          <BuildCard icon="🏗️" title="Open-Source Infrastructure" sub="Foundational components designed to be composable, secure, and independently operable." items={INFRA} tone="emerald" />
        </Reveal>
        <Reveal delay={120}>
          <BuildCard icon="📚" title="Educational Tools & Resources" sub="Learning materials built for the public, not for gatekeepers." items={EDU} tone="violet" />
        </Reveal>
      </div>

      <Reveal delay={100}>
        <a
          href={REPOS}
          target="_blank"
          rel="noreferrer"
          className="group mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-sky-400/20 bg-sky-400/5 p-6 transition hover:border-sky-400/40 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-4">
            <span className="text-2xl">📌</span>
            <p className="text-slate-300">
              Browse our repositories to see what's active right now. <span className="text-slate-500">Pinned repos highlight our flagship work.</span>
            </p>
          </div>
          <span className="flex shrink-0 items-center gap-2 font-semibold text-sky-300">
            View repositories <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </a>
      </Reveal>
    </section>
  );
}

/* ───────────────────────── CONSENSUS ───────────────────────── */
export function Consensus() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => setActive((a) => (a + 1) % STEPS.length), 4200);
    return () => clearInterval(id);
  }, [auto]);

  const pick = (i: number) => {
    setAuto(false);
    setActive(i);
  };
  const step = STEPS[active];

  return (
    <section id="consensus" className="border-t border-white/5 bg-white/[0.015] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="How we reach consensus" title="A process anyone can read, join, and verify" center>
          Collaboration at scale only works when the process is clear. Click a stage to explore it.
        </SectionHeading>

        <Reveal>
          {/* stepper */}
          <div className="relative mb-8">
            <div className="absolute left-0 right-0 top-7 hidden h-px bg-white/10 md:block" />
            <div
              className="absolute left-0 top-7 hidden h-px bg-gradient-to-r from-emerald-400 to-sky-400 transition-all duration-500 md:block"
              style={{ width: `${(active / (STEPS.length - 1)) * 100}%` }}
            />
            <div className="relative grid grid-cols-5 gap-2">
              {STEPS.map((s, i) => (
                <button key={s.key} onClick={() => pick(i)} className="group flex flex-col items-center gap-3 outline-none" aria-pressed={i === active}>
                  <span
                    className={cn(
                      "flex h-14 w-14 items-center justify-center rounded-2xl border text-2xl transition-all duration-300",
                      i === active
                        ? "scale-110 border-emerald-400 bg-emerald-400/15 shadow-lg shadow-emerald-500/25"
                        : i < active
                          ? "border-emerald-400/40 bg-emerald-400/5"
                          : "border-white/10 bg-ink group-hover:border-white/30",
                    )}
                  >
                    {s.icon}
                  </span>
                  <span className={cn("text-xs font-semibold sm:text-sm", i === active ? "text-white" : "text-slate-500")}>{s.key}</span>
                </button>
              ))}
            </div>
          </div>

          {/* detail */}
          <div className="card mx-auto max-w-3xl p-7 text-center sm:p-9" key={active}>
            <span className="inline-block rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 font-mono text-xs text-emerald-300">
              Step {active + 1} · {step.tag}
            </span>
            <h3 className="mt-4 text-2xl font-bold text-white">{step.key}</h3>
            <p className="mx-auto mt-3 max-w-xl leading-relaxed text-slate-400">{step.text}</p>
            <div className="mt-6 flex items-center justify-center gap-2 font-mono text-xs text-slate-500">
              <svg viewBox="0 0 24 24" className="h-4 w-4 text-sky-400" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5" />
              </svg>
              Feedback & iteration feed back into new proposals
            </div>
          </div>
        </Reveal>

        <p className="mx-auto mt-10 max-w-xl text-center text-sm italic text-slate-500">
          Our governance model is a living document. It evolves with the community that maintains it.
        </p>
      </div>
    </section>
  );
}

/* ───────────────────────── GET INVOLVED ───────────────────────── */
function CopyBlock() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(QUICKSTART);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#050810] shadow-2xl shadow-black/40">
      <div className="flex items-center justify-between border-b border-white/5 bg-white/[0.03] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-red-400/80" />
          <span className="h-3 w-3 rounded-full bg-amber-400/80" />
          <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
          <span className="ml-3 font-mono text-xs text-slate-500">quick-start.sh</span>
        </div>
        <button onClick={copy} className="rounded-md border border-white/10 px-3 py-1 font-mono text-xs text-slate-300 transition hover:bg-white/10">
          {copied ? "✓ Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7">
        <code>
          {QUICKSTART.split("\n").map((line, i) => (
            <div key={i} className={line.startsWith("#") ? "text-slate-500" : line ? "text-emerald-200" : ""}>
              {line.startsWith("#") ? line : line ? (<><span className="select-none text-sky-400">$ </span>{line}</>) : "\u00A0"}
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}

export function Involved() {
  const [sel, setSel] = useState(0);
  const p = PATHS[sel];

  return (
    <section id="involved" className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
      <SectionHeading eyebrow="Get involved" title={<>You don't need to write code to <span className="text-gradient">make a real impact</span></>}>
        There are many ways to contribute. Pick what you want to do and we'll point you to where to start.
      </SectionHeading>

      <div className="grid gap-6 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <div className="space-y-2" role="tablist" aria-label="Ways to contribute">
            {PATHS.map((x, i) => (
              <button
                key={x.want}
                role="tab"
                aria-selected={i === sel}
                onClick={() => setSel(i)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition",
                  i === sel ? "border-emerald-400/40 bg-emerald-400/10 text-white" : "border-white/8 bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-slate-200",
                )}
              >
                <span className="text-xl">{x.icon}</span>
                <span className="text-sm font-semibold sm:text-base">
                  <span className="font-normal opacity-60">I want to </span>
                  {x.want.charAt(0).toLowerCase() + x.want.slice(1)}
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-3">
          <div className="card relative h-full overflow-hidden p-7 sm:p-9" key={sel}>
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-emerald-400/10 blur-3xl" />
            <div className="relative">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 text-3xl">{p.icon}</div>
              <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">Start here</p>
              <h3 className="mt-2 text-2xl font-bold text-white">{p.start}</h3>
              <p className="mt-4 leading-relaxed text-slate-400">{p.detail}</p>
              <a
                href={p.href ?? REPOS}
                target="_blank"
                rel="noreferrer"
                className="group mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-emerald-300"
              >
                {p.href ? "Open Discussions" : "Find a repository"} <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      {/* quick start */}
      <div className="mt-20 grid items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-emerald-400">{"// "}Quick start for contributors</p>
          <h3 className="text-3xl font-extrabold tracking-tight text-white">From fork to pull request in four steps.</h3>
          <p className="mt-4 leading-relaxed text-slate-400">
            Each repository includes its own <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-sm text-emerald-300">CONTRIBUTING.md</code> with specific guidelines.
            Please read it before submitting a pull request.
          </p>
          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h4 className="flex items-center gap-2 font-bold text-white">🧑‍🤝‍🧑 Community standards</h4>
            <p className="mt-2 text-sm text-slate-400">We are committed to a respectful, inclusive, and harassment-free environment for everyone.</p>
            <ul className="mt-4 space-y-2">
              {STANDARDS.map((s) => (
                <li key={s} className="flex gap-2.5 text-sm text-slate-300">
                  <span className="text-emerald-400">✓</span> {s}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <CopyBlock />
          <div className="mt-4 flex gap-3 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 text-sm text-slate-300">
            <span className="text-lg">🔐</span>
            <p>
              <strong className="text-amber-300">Security issues:</strong> please report vulnerabilities <em>privately</em> via each repository's <code className="font-mono text-amber-200">SECURITY.md</code> (or
              GitHub's private vulnerability reporting) rather than opening a public issue.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── ROADMAP ───────────────────────── */
export function Roadmap() {
  return (
    <section id="roadmap" className="border-t border-white/5 bg-white/[0.015] py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-5">
        <SectionHeading eyebrow="Roadmap" title="We build in public" center>
          Our direction is shaped by the community. These are our high-level focus areas.
        </SectionHeading>

        <div className="relative">
          <div className="absolute bottom-4 left-[27px] top-4 w-px bg-gradient-to-b from-emerald-400/60 via-sky-400/30 to-transparent" />
          <ol className="space-y-5">
            {ROADMAP.map((r, i) => (
              <Reveal key={r.title} delay={i * 60}>
                <li className="relative flex gap-5">
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-panel text-2xl">{r.icon}</div>
                  <div className="card flex-1 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-bold text-white">
                        <span className="mr-2 font-mono text-sm text-slate-600">0{i + 1}</span>
                        {r.title}
                      </h3>
                      <span className="flex items-center gap-1.5 rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[11px] text-slate-400">
                        <span className="inline-block h-3 w-3 rounded-[3px] border border-slate-500" /> Planned
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{r.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal className="mt-12">
          <div className="flex flex-col items-start gap-4 rounded-2xl border border-violet-400/20 bg-violet-400/5 p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-slate-300">
              💡 <strong className="text-white">Want to influence the roadmap?</strong> Open a proposal or join the discussion. This is <em>your</em> roadmap too.
            </p>
            <a href={DISCUSSIONS} target="_blank" rel="noreferrer" className="shrink-0 rounded-lg bg-violet-400 px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-violet-300">
              Join the discussion
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── LICENSE + FAQ ───────────────────────── */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="mx-auto max-w-4xl px-5 py-24 sm:py-32">
      <SectionHeading eyebrow="FAQ" title="Questions, answered openly" center />

      <Reveal>
        <div className="divide-y divide-white/8 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
          {FAQ.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-white/[0.03]"
                >
                  <span className="font-semibold text-white">{f.q}</span>
                  <span className={cn("flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 text-lg text-emerald-400 transition-transform duration-300", isOpen && "rotate-45")}>+</span>
                </button>
                <div className={cn("grid transition-all duration-300", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 leading-relaxed text-slate-400">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Reveal>

      <Reveal className="mt-8">
        <div className="flex gap-4 rounded-2xl border border-orange-400/20 bg-orange-400/5 p-6">
          <span className="text-2xl">📜</span>
          <div>
            <h3 className="font-bold text-white">Licensing</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-400">
              Our projects are released under <strong className="text-orange-300">open-source licenses</strong> so you are free to use, study, modify, and share them. Each repository specifies its own license in its{" "}
              <code className="font-mono text-orange-200">LICENSE</code> file. Please check it before reuse.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ───────────────────────── CTA + FOOTER ───────────────────────── */
export function Cta() {
  return (
    <section className="relative overflow-hidden border-t border-white/5 py-24 sm:py-32">
      <div className="absolute left-1/2 top-1/2 h-[400px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-emerald-500/20 via-sky-500/15 to-violet-500/20 blur-[100px]" />
      <Reveal className="relative mx-auto max-w-3xl px-5 text-center">
        <div className="text-5xl">🌐</div>
        <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
          Build with us. <span className="text-gradient">Own what you build.</span>
        </h2>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href={REPOS} target="_blank" rel="noreferrer" className="w-full rounded-xl bg-white px-6 py-3.5 font-semibold text-slate-900 transition hover:bg-emerald-300 sm:w-auto">
            Explore Repositories
          </a>
          <a href={DISCUSSIONS} target="_blank" rel="noreferrer" className="w-full rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10 sm:w-auto">
            Join Discussions
          </a>
          <a href={ORG} target="_blank" rel="noreferrer" className="w-full rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10 sm:w-auto">
            Star Our Work ⭐
          </a>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-sm text-slate-500 sm:flex-row">
        <div className="flex items-center gap-2 font-semibold text-slate-300">
          <span>🛡️</span> The Sovereign Protocol Group
        </div>
        <p className="text-center">
          Made with 🤝 by developers, for everyone. With "Love" — <span className="text-slate-300">Fariz Tiger</span>
        </p>
        <a href={ORG} target="_blank" rel="noreferrer" className="flex items-center gap-2 transition hover:text-white">
          <GitHubIcon className="h-4 w-4" /> GitHub
        </a>
      </div>
    </footer>
  );
}
