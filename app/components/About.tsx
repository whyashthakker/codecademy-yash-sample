export default function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-5xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16 items-start">
        <div className="space-y-4">
          <p className="text-xs text-white/25 tracking-widest uppercase">About</p>
          <h2 className="text-3xl md:text-4xl font-semibold text-white/90 leading-tight">
            Building & teaching AI for over a decade
          </h2>
        </div>

        <div className="space-y-5 text-white/50 text-[15px] leading-relaxed">
          <p>
            I'm a globally recognized expert in Generative AI — founder of{" "}
            <a href="https://aisolo.in" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white underline underline-offset-2 decoration-white/20 transition-colors">
              AISOLO Technologies
            </a>{" "}
            and creator of AI products used by hundreds of thousands of people monthly.
          </p>
          <p>
            Over 12+ years I've worked with TATA Group, PayPal, and Fortune 500 companies across Fintech, Edtech, Regtech, and Martech. I now focus on AI education and product leadership — helping individuals and enterprises unlock the practical power of AI.
          </p>
          <p>
            My teaching spans Udemy, Coursera, Codecademy, and live bootcamps, with students in 150+ countries. I hold an MBA from SIMSREE and a B.Tech in Information Technology.
          </p>

          <div className="pt-2 flex flex-wrap gap-2">
            {["Gaming", "Coding", "Traveling"].map((hobby) => (
              <span key={hobby} className="text-xs px-3 py-1 rounded-full border border-white/[0.07] text-white/30">
                {hobby}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Trusted by */}
      <div className="mt-20 pt-10 border-t border-white/[0.05]">
        <p className="text-xs text-white/20 tracking-widest uppercase mb-8">Worked with</p>
        <div className="flex flex-wrap gap-6 md:gap-10">
          {["TATA Group", "PayPal", "Fortune 500s", "Tech Institutes"].map((org) => (
            <span key={org} className="text-sm text-white/30 font-medium">{org}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
