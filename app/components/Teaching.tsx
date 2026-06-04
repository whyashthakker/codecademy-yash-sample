const platforms = [
  {
    name: "Udemy",
    url: "https://www.udemy.com",
    stat: "250,000+",
    sub: "enrolled students",
    detail: "50+ AI courses · 4.5+ avg rating",
  },
  {
    name: "Coursera",
    url: "https://www.coursera.org",
    stat: "Academic",
    sub: "partnerships",
    detail: "University-level AI education",
  },
  {
    name: "Codecademy",
    url: "https://www.codecademy.com",
    stat: "Bootcamps",
    sub: "interactive",
    detail: "Hands-on coding exercises",
  },
  {
    name: "YouTube",
    url: "https://youtube.com",
    stat: "11,000+",
    sub: "subscribers",
    detail: "500+ free AI tutorials",
  },
];

const bootcamps = [
  {
    name: "AI Maker",
    format: "3-week intensive",
    desc: "End-to-end AI product building from idea to launch.",
  },
  {
    name: "Claude for Work",
    format: "3-week intensive",
    desc: "Practical Claude & LLM workflows for teams and individuals.",
  },
  {
    name: "Enterprise AI Workshop",
    format: "Corporate · Custom",
    desc: "Tailored AI adoption programs for Fortune 500 companies.",
  },
];

const topics = [
  "Generative AI",
  "Prompt Engineering",
  "LLMs & ChatGPT",
  "AI for Business Leaders",
  "Content Automation",
  "AI-Powered Research",
  "SEO with AI",
  "Product Management with AI",
  "AI for Creators",
  "AI Software Development",
];

export default function Teaching() {
  return (
    <section id="teaching" className="py-24 px-6 max-w-5xl mx-auto">
      <p className="text-xs text-white/25 tracking-widest uppercase mb-3">Teaching</p>
      <div className="flex flex-col md:flex-row md:items-end gap-4 justify-between mb-14">
        <h2 className="text-3xl md:text-4xl font-semibold text-white/90 leading-tight max-w-sm">
          250K+ students across the world
        </h2>
        <p className="text-sm text-white/30 max-w-xs">
          Students from 150+ countries · 1M+ hours of AI education delivered · 80%+ implement AI within 30 days
        </p>
      </div>

      {/* Platform cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {platforms.map((p) => (
          <a
            key={p.name}
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 hover:bg-white/[0.04] hover:border-white/[0.12] transition-all"
          >
            <div className="text-lg font-semibold text-white/80 group-hover:text-white transition-colors mb-1">
              {p.stat}
            </div>
            <div className="text-xs text-white/30 mb-3">{p.sub}</div>
            <div className="text-[11px] text-white/20">{p.detail}</div>
            <div className="mt-4 text-xs font-medium text-white/50">{p.name}</div>
          </a>
        ))}
      </div>

      {/* Bootcamps */}
      <div className="mb-12">
        <p className="text-xs text-white/25 tracking-widest uppercase mb-5">Bootcamps & Workshops</p>
        <div className="grid md:grid-cols-3 gap-4">
          {bootcamps.map((b) => (
            <div
              key={b.name}
              className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5"
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-sm font-semibold text-white/80">{b.name}</h3>
                <span className="text-[10px] text-white/25">{b.format}</span>
              </div>
              <p className="text-xs text-white/35 leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Topics */}
      <div>
        <p className="text-xs text-white/25 tracking-widest uppercase mb-5">Course Topics</p>
        <div className="flex flex-wrap gap-2">
          {topics.map((t) => (
            <span
              key={t}
              className="text-xs px-3 py-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] text-white/40"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
