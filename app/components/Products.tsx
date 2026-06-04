const products = [
  {
    name: "Olly.social",
    url: "https://olly.social",
    description:
      "AI-powered browser extension for social media productivity. Intelligent comment generation, content summarization, and engagement optimization across LinkedIn, Twitter, and more.",
    stats: [
      { label: "Active Users", value: "25,000+" },
      { label: "Paid Subscribers", value: "5,000+" },
      { label: "Conversion Rate", value: "20%" },
    ],
    badge: "Live",
  },
  {
    name: "Explainx.ai",
    url: "https://explainx.ai",
    description:
      "Enterprise-grade AI model explainability and monitoring platform. Interpretability insights, bias detection, and performance monitoring for ML models in production.",
    stats: [
      { label: "Monthly Users", value: "100K+" },
      { label: "Focus", value: "Enterprise" },
      { label: "Use Case", value: "MLOps" },
    ],
    badge: "Live",
  },
  {
    name: "Infloq.com",
    url: "https://infloq.com",
    description:
      "AI-powered influencer marketing platform for SMBs and startups. Streamlines creator discovery, campaign management, and ROI tracking using machine learning.",
    stats: [
      { label: "Launched", value: "2025" },
      { label: "Target", value: "SMBs" },
      { label: "Category", value: "Martech" },
    ],
    badge: "New",
  },
];

export default function Products() {
  return (
    <section id="products" className="py-24 px-6 max-w-5xl mx-auto">
      <div className="flex items-end justify-between mb-14">
        <div>
          <p className="text-xs text-white/25 tracking-widest uppercase mb-3">AI Products</p>
          <h2 className="text-3xl md:text-4xl font-semibold text-white/90 leading-tight">
            Things I've built
          </h2>
        </div>
        <p className="hidden md:block text-sm text-white/30 max-w-xs text-right">
          Under AISOLO Technologies, leveraging Generative AI, LLMs, and modern ML
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {products.map((p) => (
          <a
            key={p.name}
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 hover:bg-white/[0.04] hover:border-white/[0.12] transition-all duration-200"
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-base font-semibold text-white/85 group-hover:text-white transition-colors">
                {p.name}
              </h3>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400/80 border border-emerald-500/20">
                {p.badge}
              </span>
            </div>

            <p className="text-sm text-white/40 leading-relaxed mb-6">{p.description}</p>

            <div className="grid grid-cols-3 gap-2 pt-4 border-t border-white/[0.05]">
              {p.stats.map((s) => (
                <div key={s.label}>
                  <div className="text-sm font-medium text-white/70">{s.value}</div>
                  <div className="text-[10px] text-white/25 mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
