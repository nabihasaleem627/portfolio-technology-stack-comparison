import { recommendation } from "../data/stackData";
import SectionHeader from "./SectionHeader";

export default function Recommendation() {
  return (
    <section id="recommendation" className="py-20 px-6 bg-slate-50">
      <div className="max-w-3xl mx-auto">
        <SectionHeader
          eyebrow="Task 5"
          title="Recommended Stack"
          subtitle="Based on your constraints — free budget, intermediate skill level, two-week deadline, and no backend requirement."
        />

        {/* Pick banner */}
        <div className="rounded-2xl border-2 border-violet-400 bg-gradient-to-br from-violet-600 to-indigo-700 p-8 text-white shadow-xl shadow-violet-200 mb-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="rounded-full bg-white/20 border border-white/30 px-3 py-1 text-sm font-semibold">
              ★ Best Pick
            </span>
          </div>
          <div className="flex items-start gap-4 mt-3">
            <span className="text-5xl">{recommendation.icon}</span>
            <div>
              <h3 className="text-2xl font-bold leading-tight">{recommendation.pick}</h3>
              <p className="text-violet-200 mt-1 text-sm">
                A static, component-driven site deployed for free on Vercel — no backend needed.
              </p>
            </div>
          </div>
        </div>

        {/* Reasons */}
        <div className="space-y-4">
          {recommendation.reasons.map((r, i) => (
            <div key={i} className="flex gap-4 bg-white rounded-xl border border-slate-200 shadow-sm p-5">
              <div className="shrink-0 h-8 w-8 rounded-full bg-violet-100 text-violet-700 font-bold text-sm flex items-center justify-center">
                {i + 1}
              </div>
              <div>
                <p className="font-semibold text-slate-900 mb-1">{r.title}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{r.body}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Quick start box */}
        <div className="mt-10 rounded-xl bg-slate-900 text-slate-100 p-6 shadow-lg">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3">
            Quick-start command
          </p>
          <code className="text-violet-300 text-sm font-mono block leading-relaxed">
            npm create vite@latest my-portfolio -- --template react-ts<br />
            cd my-portfolio<br />
            npm install<br />
            npm install -D tailwindcss @tailwindcss/vite<br />
            npm install react-router-dom yet-another-react-lightbox<br />
            npm run dev
          </code>
          <p className="mt-4 text-xs text-slate-500">
            That's your entire dev environment. No backend. No CMS. No database. Just React, Tailwind, and Vite.
          </p>
        </div>
      </div>
    </section>
  );
}
