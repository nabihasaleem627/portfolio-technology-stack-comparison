import { useState } from "react";
import { pressureTests, stacks } from "../data/stackData";
import SectionHeader from "./SectionHeader";

const verdictConfig = {
  pass: {
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    badge: "bg-emerald-100 text-emerald-800",
    icon: "✅",
    label: "Handles It Well",
  },
  warn: {
    bg: "bg-amber-50",
    border: "border-amber-200",
    badge: "bg-amber-100 text-amber-800",
    icon: "⚠️",
    label: "Concern",
  },
  fail: {
    bg: "bg-rose-50",
    border: "border-rose-200",
    badge: "bg-rose-100 text-rose-800",
    icon: "❌",
    label: "Fails",
  },
};

export default function PressureTest() {
  const [openTest, setOpenTest] = useState<number>(0);

  return (
    <section id="pressure" className="py-20 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <SectionHeader
          eyebrow="Task 4"
          title="Pressure Test"
          subtitle="Four hard questions that expose what each option really costs you in practice. Click each question to read the full answer."
        />

        <div className="space-y-4">
          {pressureTests.map((test, ti) => {
            const answers = [test.answers.optionA, test.answers.optionB, test.answers.optionC];
            const isOpen = openTest === ti;

            return (
              <div
                key={ti}
                className="rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
              >
                {/* Question row */}
                <button
                  onClick={() => setOpenTest(isOpen ? -1 : ti)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 bg-slate-50 hover:bg-slate-100 transition-colors text-left"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl shrink-0">{test.icon}</span>
                    <span className="font-semibold text-slate-800 text-base leading-snug">
                      {test.question}
                    </span>
                  </div>
                  <span className="shrink-0 text-slate-400 text-lg transition-transform duration-200" style={{ transform: isOpen ? "rotate(90deg)" : "rotate(0deg)" }}>
                    ›
                  </span>
                </button>

                {/* Answer panels */}
                {isOpen && (
                  <div className="divide-y divide-slate-100">
                    {answers.map((answer, ai) => {
                      const cfg = verdictConfig[answer.verdict];
                      const isNA = answer.text.startsWith("N/A");
                      return (
                        <div
                          key={ai}
                          className={`px-6 py-5 ${isNA ? "bg-slate-50 opacity-50" : cfg.bg}`}
                        >
                          <div className="flex flex-wrap items-center gap-2 mb-3">
                            <span className="font-bold text-slate-800 text-sm">
                              {stacks[ai].icon} {stacks[ai].badge} — {stacks[ai].name.split(" + ")[0]}
                            </span>
                            {!isNA && (
                              <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${cfg.badge}`}>
                                {cfg.icon} {cfg.label}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-slate-700 leading-relaxed">{answer.text}</p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
