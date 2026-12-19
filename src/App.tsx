import { Build, Consensus, Cta, Faq, Footer, Hero, Involved, Mission, Nav, Principles, Roadmap, Ticker } from "@/components/sections";

export default function App() {
  return (
    <div className="min-h-screen bg-ink">
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Mission />
        <Principles />
        <Build />
        <Consensus />
        <Involved />
        <Roadmap />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
