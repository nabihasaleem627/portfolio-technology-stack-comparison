export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 text-sm py-10 px-6">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-violet-400 font-bold text-base">Portfolio Stack Advisor</span>
          <span className="text-slate-600">—</span>
          <span>Technical comparison guide for intermediate developers</span>
        </div>
        <div className="flex flex-wrap gap-4">
          <a href="#stacks" className="hover:text-slate-200 transition-colors">Stack Options</a>
          <a href="#comparison" className="hover:text-slate-200 transition-colors">Comparison</a>
          <a href="#pressure" className="hover:text-slate-200 transition-colors">Pressure Test</a>
          <a href="#recommendation" className="hover:text-slate-200 transition-colors">Pick</a>
          <a href="#rationale" className="hover:text-slate-200 transition-colors">Rationale</a>
        </div>
      </div>
    </footer>
  );
}
