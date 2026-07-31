export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-20 px-6">
      {/* Decorative grid */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Glow blob */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-violet-600 opacity-20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-4xl mx-auto text-center space-y-6">
        {/* Badge */}
        <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-1.5 text-sm font-medium text-violet-300">
          <span className="h-2 w-2 rounded-full bg-violet-400 animate-pulse" />
          Technical Advisor Report
        </span>

        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight tracking-tight">
          Portfolio Stack{" "}
          <span className="bg-gradient-to-r from-violet-400 to-sky-400 bg-clip-text text-transparent">
            Comparison Guide
          </span>
        </h1>

        <p className="text-slate-300 text-lg max-w-2xl mx-auto leading-relaxed">
          An objective, pressure-tested analysis of three technology stacks for
          your portfolio website — from the simplest to the most powerful.
          Read the trade-offs, then decide.
        </p>

        {/* Constraint pills */}
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          {[
            { icon: "💰", label: "Budget: Free only" },
            { icon: "🧑‍💻", label: "Skill: Intermediate" },
            { icon: "🗺️", label: "7 sections" },
            { icon: "⚙️", label: "No backend required" },
            { icon: "📅", label: "~2 week timeline" },
          ].map((pill) => (
            <span
              key={pill.label}
              className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-sm text-slate-200 border border-white/10"
            >
              <span>{pill.icon}</span>
              {pill.label}
            </span>
          ))}
        </div>

        {/* Jump links */}
        <div className="flex flex-wrap justify-center gap-3 pt-4">
          {[
            { href: "#stacks", label: "Stack Options" },
            { href: "#comparison", label: "Comparison Table" },
            { href: "#pressure", label: "Pressure Test" },
            { href: "#recommendation", label: "Recommendation" },
            { href: "#rationale", label: "My Rationale" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 px-4 py-2 text-sm font-medium text-white transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
