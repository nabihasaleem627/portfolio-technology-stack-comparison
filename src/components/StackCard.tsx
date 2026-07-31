import { useState } from "react";
import type { StackOption } from "../data/stackData";

const colorMap: Record<string, string> = {
  emerald: "bg-emerald-100 text-emerald-800 border-emerald-200",
  violet: "bg-violet-100 text-violet-800 border-violet-200",
  sky: "bg-sky-100 text-sky-800 border-sky-200",
};

const accentMapBg: Record<string, string> = {
  "bg-emerald-500": "bg-emerald-500",
  "bg-violet-500": "bg-violet-500",
  "bg-sky-500": "bg-sky-500",
};

const accentMapLight: Record<string, string> = {
  "bg-emerald-50": "bg-emerald-50",
  "bg-violet-50": "bg-violet-50",
  "bg-sky-50": "bg-sky-50",
};

const accentMapText: Record<string, string> = {
  "text-emerald-700": "text-emerald-700",
  "text-violet-700": "text-violet-700",
  "text-sky-700": "text-sky-700",
};

const accentMapBorder: Record<string, string> = {
  "border-emerald-400": "border-emerald-400",
  "border-violet-400": "border-violet-400",
  "border-sky-400": "border-sky-400",
};

type Tab = "overview" | "howto" | "pros" | "cons" | "tradeoffs";

export default function StackCard({ stack }: { stack: StackOption }) {
  const [tab, setTab] = useState<Tab>("overview");

  const tabs: { id: Tab; label: string; icon: string }[] = [
    { id: "overview", label: "Overview", icon: "🗂️" },
    { id: "howto", label: "How to Build", icon: "🛠️" },
    { id: "pros", label: "Advantages", icon: "✅" },
    { id: "cons", label: "Disadvantages", icon: "❌" },
    { id: "tradeoffs", label: "Trade-offs", icon: "⚖️" },
  ];

  const badgeClass = colorMap[stack.badgeColor] ?? "bg-slate-100 text-slate-800 border-slate-200";

  return (
    <div
      id={stack.id}
      className={`rounded-2xl border-2 ${accentMapBorder[stack.accentBorder]} bg-white shadow-sm overflow-hidden`}
    >
      {/* Card header */}
      <div className={`${accentMapLight[stack.accentLight]} px-6 py-5 border-b border-slate-100`}>
        <div className="flex flex-wrap items-start gap-3">
          <span className="text-4xl leading-none">{stack.icon}</span>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span
                className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badgeClass}`}
              >
                {stack.badge}
              </span>
              <span className="rounded-full bg-slate-100 border border-slate-200 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                #{stack.rank} Simplest → Most Powerful
              </span>
            </div>
            <h3 className="text-xl font-bold text-slate-900">{stack.name}</h3>
            <p className={`text-sm font-medium mt-0.5 ${accentMapText[stack.accentText]}`}>
              {stack.tagline}
            </p>
          </div>
        </div>

        {/* Tech pills */}
        <div className="flex flex-wrap gap-2 mt-4">
          {stack.technologies.map((t) => (
            <span
              key={t}
              className="rounded-md bg-white/80 border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 shadow-sm"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Backend status banner */}
      <div
        className={`px-6 py-3 flex items-start gap-2 text-sm border-b border-slate-100 ${
          stack.requiresBackend
            ? "bg-amber-50 text-amber-800"
            : "bg-emerald-50 text-emerald-800"
        }`}
      >
        <span className="mt-0.5 shrink-0">{stack.requiresBackend ? "⚠️" : "✅"}</span>
        <div>
          <span className="font-semibold">{stack.requiresBackend ? "Backend required" : "No backend required"}</span>
          {" — "}
          <span>{stack.backendNote}</span>
        </div>
      </div>

      {/* Hosting */}
      <div className="px-6 py-3 flex flex-wrap items-center gap-2 text-sm border-b border-slate-100 bg-slate-50">
        <span className="text-slate-500 font-medium shrink-0">🌐 Free hosting:</span>
        {stack.hostingPlatforms.map((h) => (
          <a
            key={h.name}
            href={h.url}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md bg-white border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:text-violet-700 hover:border-violet-300 transition-colors shadow-sm"
          >
            {h.name} ↗
          </a>
        ))}
      </div>

      {/* Tab bar */}
      <div className="flex overflow-x-auto border-b border-slate-100 bg-white">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex items-center gap-1.5 px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors duration-150 ${
              tab === t.id
                ? `border-violet-500 text-violet-700 bg-violet-50`
                : "border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50"
            }`}
          >
            <span>{t.icon}</span>
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="px-6 py-5 min-h-[200px]">
        {tab === "overview" && (
          <p className="text-slate-700 leading-relaxed">{stack.techDetails}</p>
        )}

        {tab === "howto" && (
          <ol className="space-y-3">
            {stack.howToBuild.map((step, i) => (
              <li key={i} className="flex gap-3">
                <span
                  className={`shrink-0 mt-0.5 h-6 w-6 rounded-full ${accentMapBg[stack.accentColor]} text-white text-xs font-bold flex items-center justify-center`}
                >
                  {i + 1}
                </span>
                <p className="text-slate-700 leading-relaxed text-sm">{step}</p>
              </li>
            ))}
          </ol>
        )}

        {tab === "pros" && (
          <ul className="space-y-2.5">
            {stack.pros.map((p, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="shrink-0 mt-0.5 text-emerald-500">✓</span>
                <span className="text-slate-700 text-sm leading-relaxed">{p}</span>
              </li>
            ))}
          </ul>
        )}

        {tab === "cons" && (
          <ul className="space-y-2.5">
            {stack.cons.map((c, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="shrink-0 mt-0.5 text-rose-500">✗</span>
                <span className="text-slate-700 text-sm leading-relaxed">{c}</span>
              </li>
            ))}
          </ul>
        )}

        {tab === "tradeoffs" && (
          <div className="flex gap-3">
            <span className="shrink-0 text-2xl mt-0.5">⚖️</span>
            <p className="text-slate-700 leading-relaxed">{stack.tradeoffs}</p>
          </div>
        )}
      </div>
    </div>
  );
}
