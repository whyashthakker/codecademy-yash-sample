export default function Footer() {
  return (
    <footer className="px-6 py-8 max-w-5xl mx-auto border-t border-white/[0.05]">
      <div className="flex flex-col md:flex-row items-center justify-between gap-3">
        <span className="text-xs text-white/20">
          © {new Date().getFullYear()} Yash Thakker · AISOLO Technologies
        </span>
        <span className="text-xs text-white/15">
          Mumbai, India
        </span>
      </div>
    </footer>
  );
}
