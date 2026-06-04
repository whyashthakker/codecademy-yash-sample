const socials = [
  { label: "YouTube", url: "https://youtube.com/@yashthakker" },
  { label: "LinkedIn", url: "https://linkedin.com/in/yashthakker" },
  { label: "Twitter / X", url: "https://twitter.com/yashthakker" },
  { label: "Instagram", url: "https://instagram.com/yashthakker" },
  { label: "Udemy", url: "https://udemy.com/user/yashthakker" },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 max-w-5xl mx-auto">
      <div className="rounded-3xl border border-white/[0.07] bg-white/[0.02] p-10 md:p-14">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-xs text-white/25 tracking-widest uppercase mb-4">Contact</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-white/90 leading-tight mb-4">
              Let's work together
            </h2>
            <p className="text-sm text-white/40 leading-relaxed mb-8">
              Open for partnerships, corporate AI training, course collaborations, speaking engagements, and consulting.
            </p>
            <a
              href="mailto:yash@explainx.ai"
              className="inline-flex items-center gap-2 bg-white text-black text-sm font-medium px-6 py-3 rounded-full hover:bg-white/90 transition-colors"
            >
              yash@explainx.ai
            </a>
          </div>

          <div>
            <p className="text-xs text-white/25 tracking-widest uppercase mb-5">Find me online</p>
            <ul className="space-y-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-sm text-white/40 hover:text-white/80 transition-colors group"
                  >
                    <span>{s.label}</span>
                    <span className="text-white/15 group-hover:text-white/40 transition-colors text-xs">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
