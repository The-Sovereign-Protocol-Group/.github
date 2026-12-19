export const ORG = "https://github.com/The-Sovereign-Protocol-Group";
export const REPOS = "https://github.com/orgs/The-Sovereign-Protocol-Group/repositories";
export const DISCUSSIONS = "https://github.com/orgs/The-Sovereign-Protocol-Group/discussions";

export const NAV = [
  { href: "#mission", label: "Mission" },
  { href: "#principles", label: "Principles" },
  { href: "#build", label: "What We Build" },
  { href: "#consensus", label: "How We Work" },
  { href: "#involved", label: "Get Involved" },
  { href: "#roadmap", label: "Roadmap" },
  { href: "#faq", label: "FAQ" },
];

export const PILLARS = [
  {
    icon: "🏗️",
    title: "Open Infrastructure",
    text: "Reliable, well-documented, auditable building blocks (protocols, libraries, services, and tooling) that anyone can adopt, fork, and extend.",
    accent: "from-emerald-400/20",
  },
  {
    icon: "📚",
    title: "Public Education",
    text: "Free, clear, practical learning resources that lower the barrier to entry, so more people can build, contribute, and become sovereign over their own tech.",
    accent: "from-violet-400/20",
  },
];

export const PRINCIPLES = [
  { icon: "🤝", title: "Consensus over control", text: "Important decisions are made openly, with many voices, not behind closed doors. No single maintainer, company, or country owns the direction." },
  { icon: "🗝️", title: "Sovereignty by design", text: "Our software should be self-hostable, forkable, and understandable. Users should never be locked in." },
  { icon: "🔓", title: "Open by default", text: "Code, documentation, discussions, and decisions are public. If it can be open, it is open." },
  { icon: "🎓", title: "Education is infrastructure", text: "A tool nobody can learn to use is a tool nobody truly owns. Documentation and teaching are first-class deliverables." },
  { icon: "🔍", title: "Transparency & verifiability", text: "Claims should be checkable. We favor reproducible builds, clear specifications, and honest limitations." },
  { icon: "🛡️", title: "Security & privacy by default", text: "We design with threat models in mind and handle user data with the minimum necessary footprint." },
  { icon: "🌱", title: "Welcoming to everyone", text: "From first-time contributors to seasoned maintainers, every good-faith contribution is valued." },
];

export const INFRA = [
  ["Protocol specifications", "clear, versioned, community-reviewed specs."],
  ["Reference implementations", "readable, tested, and documented codebases."],
  ["Developer libraries & SDKs", "to make integration simple across ecosystems."],
  ["Self-hostable services & tooling", "so you can run your own, on your own terms."],
];

export const EDU = [
  ["Guides and tutorials", "from first principles to advanced practice."],
  ["Interactive learning tools", "hands-on, runnable, and beginner-friendly."],
  ["Documentation and explainers", "plain-language write-ups of complex ideas."],
  ["Open curricula", "free to use, remix, and teach from."],
];

export const STEPS = [
  { key: "Propose", icon: "💡", tag: "RFC / Issue", text: "Anyone can open an issue or proposal describing a problem and a solution. No title, seniority, or invitation required." },
  { key: "Review", icon: "🔎", tag: "Open Discussion", text: "The community discusses trade-offs openly, with a defined review window so every voice has time to be heard." },
  { key: "Decide", icon: "⚖️", tag: "Rough Consensus", text: "Rough consensus, backed by reasoned arguments and evidence, determines the outcome. Decisions and rationale are recorded publicly." },
  { key: "Build", icon: "🛠️", tag: "Pull Requests", text: "Work is done in the open via pull requests, with peer review. What ships is what was agreed, and anyone can verify it." },
  { key: "Iterate", icon: "🔁", tag: "Feedback Loop", text: "We learn from real-world use and revisit decisions when the evidence changes. Feedback flows straight back into new proposals." },
];

export const PATHS = [
  { icon: "🐛", want: "Report a bug or suggest an idea", start: "Open an issue in the relevant repository", detail: "Clear reproduction steps or a well-described use case is the most valuable thing you can give a maintainer." },
  { icon: "💻", want: "Contribute code", start: "Look for issues labeled good first issue or help wanted", detail: "Pick something small, comment that you're on it, and open a pull request. Maintainers will help you land it." },
  { icon: "✍️", want: "Improve documentation", start: "Fix typos, clarify guides, add examples, every bit counts", detail: "Documentation is a first-class deliverable here. A clearer sentence can unblock hundreds of people." },
  { icon: "🌐", want: "Translate content", start: "Help us make resources accessible in more languages", detail: "Sovereignty shouldn't depend on speaking a particular language. Translations open our work to the world." },
  { icon: "🎓", want: "Create educational content", start: "Write tutorials, build demos, or review learning materials", detail: "Turn what you know into a guide, a runnable demo, or a lesson plan that others can reuse and remix." },
  { icon: "🔍", want: "Review & audit", start: "Review pull requests, specs, and security-sensitive code", detail: "Verifiability needs many eyes. Careful review of specs and code is one of the highest-impact contributions." },
  { icon: "💬", want: "Join the discussion", start: "Participate in GitHub Discussions", detail: "Share your perspective on proposals, ask questions, and help shape the direction of the group.", href: DISCUSSIONS },
];

export const QUICKSTART = `# 1. Fork the repository you want to contribute to, then clone your fork
git clone https://github.com/<your-username>/<repository>.git
cd <repository>

# 2. Create a descriptive branch
git checkout -b feat/short-description

# 3. Make your changes, add tests/docs where relevant, and commit clearly
git commit -m "feat: concise description of the change"

# 4. Push and open a pull request
git push origin feat/short-description`;

export const STANDARDS = [
  "Be kind, patient, and constructive.",
  "Assume good faith; disagree with ideas, not people.",
  "Credit others' work generously.",
  "Follow each repository's Code of Conduct.",
];

export const ROADMAP = [
  { title: "Foundation", text: "Establish governance, contribution standards, and shared tooling across all repositories.", icon: "🏛️" },
  { title: "Core infrastructure", text: "Publish first protocol specifications and reference implementations.", icon: "⚙️" },
  { title: "Education hub", text: "Launch free, structured learning paths and beginner-friendly resources.", icon: "📘" },
  { title: "Developer experience", text: "SDKs, templates, and onboarding that make contributing effortless.", icon: "🧰" },
  { title: "Community growth", text: "Mentorship, working groups, and regional contributor networks.", icon: "🌍" },
  { title: "Sustainability", text: "Transparent, community-aligned funding and stewardship models.", icon: "♻️" },
];

export const FAQ = [
  { q: 'What does "sovereignty" mean here?', a: "The practical ability to understand, run, audit, modify, and depend on your own tools without needing permission from any single vendor, platform, or authority." },
  { q: "Do I need to be an expert developer to contribute?", a: "Not at all. Documentation, translation, design, testing, teaching, and review are all valuable. Look for good first issue labels or ask in Discussions." },
  { q: "Who owns the projects?", a: "The community. Projects are open source and governed through open consensus. No single individual or company holds exclusive control over the direction." },
  { q: "How are decisions made?", a: "Through public proposals, open review, and rough consensus, with outcomes and reasoning recorded for anyone to read." },
  { q: "Can I use your work in my own project or company?", a: "Yes, subject to each repository's open-source license. That is the whole point." },
];
