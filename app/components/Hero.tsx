export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 pt-24 pb-16 max-w-5xl mx-auto">
      <div className="space-y-6 max-w-3xl">
        <div className="inline-flex items-center gap-2 text-xs text-white/30 tracking-widest uppercase">
          <span className="w-5 h-px bg-white/20" />
          Mumbai, India · Available for partnerships
        </div>

        <h1 className="text-5xl md:text-7xl font-semibold tracking-tight leading-[1.05] text-white/95">
          Yash Thakker
        </h1>

        <p className="text-xl md:text-2xl text-white/50 font-light leading-relaxed max-w-xl">
          AI Instructor & Product Leader. Teaching{" "}
          <span className="text-white/80">250K+ students</span> worldwide. Building AI products people use every day.
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          {[
            "Generative AI",
            "LLMs",
            "Product Strategy",
            "SaaS",
            "AI Consulting",
            "Technical Leadership",
          ].map((tag) => (
            <span
              key={tag}
              className="text-xs px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-white/50"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-6 pt-4">
          <a
            href="#teaching"
            className="inline-flex items-center gap-2 text-sm bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-white/90 transition-colors"
          >
            View Courses
          </a>
          <a
            href="#contact"
            className="text-sm text-white/40 hover:text-white/80 transition-colors flex items-center gap-1.5"
          >
            Work with me
            <span className="text-white/20">→</span>
          </a>
        </div>
      </div>

      {/* Stats row */}
      <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/[0.05] rounded-2xl overflow-hidden border border-white/[0.05]">
        {[
          { value: "250K+", label: "Students Taught" },
          { value: "50+", label: "AI Courses" },
          { value: "3", label: "AI Products Built" },
          { value: "12+", label: "Years Experience" },
        ].map((stat) => (
          <div key={stat.label} className="bg-[#080808] px-6 py-6">
            <div className="text-2xl md:text-3xl font-semibold text-white/90 tabular-nums">
              {stat.value}
            </div>
            <div className="text-xs text-white/30 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
