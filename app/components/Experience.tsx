const timeline = [
  {
    period: "2020 – Present",
    role: "Founder & CEO",
    org: "AISOLO Technologies",
    desc: "Built three AI-powered products (Olly.social, Explainx.ai, Infloq.com) serving 100K+ monthly users. Leading product, strategy, and engineering.",
  },
  {
    period: "2021 – Present",
    role: "AI Instructor",
    org: "Udemy · Coursera · Codecademy",
    desc: "Created 50+ AI courses with 250K+ enrolled students across platforms. Topics range from Generative AI fundamentals to advanced LLM engineering.",
  },
  {
    period: "2012 – 2020",
    role: "Product & Business Lead",
    org: "TATA Group · PayPal · Fortune 500s",
    desc: "12+ years in technology and product leadership. Launched and scaled products across Fintech, Regtech, Edtech, and Martech generating millions in MRR.",
  },
];

const education = [
  {
    degree: "MBA",
    school: "SIMSREE",
    detail: "Sydenham Institute of Management Studies — Top 5 in Mumbai",
  },
  {
    degree: "B.Tech",
    school: "Information Technology",
    detail: "8 years hands-on AI software development (2012–2020)",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 max-w-5xl mx-auto">
      <p className="text-xs text-white/25 tracking-widest uppercase mb-3">Experience</p>
      <h2 className="text-3xl md:text-4xl font-semibold text-white/90 leading-tight mb-14 max-w-sm">
        12+ years across tech & product
      </h2>

      {/* Timeline */}
      <div className="space-y-0 mb-16">
        {timeline.map((item, i) => (
          <div
            key={i}
            className="grid md:grid-cols-[180px_1fr] gap-4 md:gap-10 py-7 border-b border-white/[0.05] last:border-0"
          >
            <div className="text-xs text-white/25 pt-0.5">{item.period}</div>
            <div>
              <div className="flex items-baseline gap-3 mb-2">
                <h3 className="text-sm font-semibold text-white/80">{item.role}</h3>
                <span className="text-xs text-white/30">{item.org}</span>
              </div>
              <p className="text-sm text-white/40 leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Education */}
      <div>
        <p className="text-xs text-white/25 tracking-widest uppercase mb-6">Education</p>
        <div className="grid md:grid-cols-2 gap-4">
          {education.map((e) => (
            <div
              key={e.degree}
              className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5"
            >
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-sm font-semibold text-white/80">{e.degree}</span>
                <span className="text-xs text-white/35">· {e.school}</span>
              </div>
              <p className="text-xs text-white/30">{e.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
