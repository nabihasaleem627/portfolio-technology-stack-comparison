import { comparisonRows, stacks } from "../data/stackData";
import SectionHeader from "./SectionHeader";

function ScoreDots({ score }: { score: number }) {
  return (
    <div className="flex items-center gap-1 justify-center mb-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={`h-2.5 w-2.5 rounded-full transition-colors ${
            i < score ? "bg-violet-500" : "bg-slate-200"
          }`}
        />
      ))}
    </div>
  );
}

function VerdictBadge({ label }: { label: string }) {
  const lc = label.toLowerCase();
  let cls = "bg-slate-100 text-slate-700";
  if (lc.includes("excellent") || lc.includes("none") || lc.includes("fastest") || lc.includes("free") || lc.includes("good") || lc.includes("very good"))
    cls = "bg-emerald-100 text-emerald-800";
  if (lc.includes("minimal") || lc.includes("fast") || lc.includes("easy"))
    cls = "bg-emerald-100 text-emerald-800";
  if (lc.includes("steep") || lc.includes("poor") || lc.includes("tedious") || lc.includes("slow") || lc.includes("basic"))
    cls = "bg-rose-100 text-rose-800";
  if (lc.includes("*") || lc.includes("risky") || lc.includes("adequate"))
    cls = "bg-amber-100 text-amber-800";

  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${cls}`}>
      {label}
    </span>
  );
}

export default function ComparisonTable() {
  return (
    <section id="comparison" className="py-20 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="Task 3"
          title="Full Comparison Table"
          subtitle="Seven criteria scored from 1 (worst) to 5 (best) relative to your constraints. Hover any row for detail notes."
        />

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-4 mb-8 text-sm">
          <div className="flex items-center gap-2">
            <div className="flex gap-0.5">
              {[1,2,3,4,5].map(i => <span key={i} className="h-2.5 w-2.5 rounded-full bg-violet-500" />)}
            </div>
            <span className="text-slate-600">= Best possible score</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex gap-0.5">
              {[1,2,3,4,5].map((_, i) => <span key={i} className={`h-2.5 w-2.5 rounded-full ${i < 2 ? "bg-violet-500" : "bg-slate-200"}`} />)}
            </div>
            <span className="text-slate-600">= Poor score</span>
          </div>
        </div>

        {/* Desktop table */}
        <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="text-left px-5 py-4 font-semibold w-52">Criterion</th>
                {stacks.map((s) => (
                  <th key={s.id} className="px-5 py-4 text-center font-semibold">
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-lg">{s.icon}</span>
                      <span>{s.badge}</span>
                      <span className="text-xs text-slate-400 font-normal">{s.name.split(" + ")[0]}</span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row, ri) => {
                const cells = [row.optionA, row.optionB, row.optionC];
                const maxScore = Math.max(...cells.map((c) => c.score));
                return (
                  <tr
                    key={row.criterion}
                    className={`border-t border-slate-100 group ${ri % 2 === 0 ? "bg-white" : "bg-slate-50"} hover:bg-violet-50 transition-colors`}
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 mb-1">
                        <span>{row.icon}</span>
                        <span className="font-semibold text-slate-800">{row.criterion}</span>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed">{row.description}</p>
                    </td>
                    {cells.map((cell, ci) => (
                      <td key={ci} className="px-5 py-4 text-center align-top">
                        <ScoreDots score={cell.score} />
                        <VerdictBadge label={cell.label} />
                        {cell.score === maxScore && (
                          <div className="mt-1">
                            <span className="text-xs text-amber-600 font-semibold">★ Best</span>
                          </div>
                        )}
                        <p className="text-xs text-slate-500 mt-2 leading-relaxed max-w-[180px] mx-auto opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          {cell.note}
                        </p>
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
            {/* Score totals */}
            <tfoot>
              <tr className="bg-slate-900 text-white border-t-2 border-violet-500">
                <td className="px-5 py-4 font-bold">Total Score</td>
                {stacks.map((s, si) => {
                  const cells = [
                    comparisonRows.map((r) => r.optionA),
                    comparisonRows.map((r) => r.optionB),
                    comparisonRows.map((r) => r.optionC),
                  ];
                  const total = cells[si].reduce((acc, c) => acc + c.score, 0);
                  const max = comparisonRows.length * 5;
                  return (
                    <td key={s.id} className="px-5 py-4 text-center">
                      <span className="text-2xl font-bold text-violet-400">{total}</span>
                      <span className="text-slate-400 text-sm"> / {max}</span>
                    </td>
                  );
                })}
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="md:hidden space-y-6">
          {comparisonRows.map((row) => (
            <div key={row.criterion} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="bg-slate-800 px-4 py-3 text-white font-semibold flex items-center gap-2">
                <span>{row.icon}</span>{row.criterion}
              </div>
              <p className="px-4 pt-3 text-xs text-slate-500">{row.description}</p>
              <div className="p-4 grid grid-cols-3 gap-3">
                {[row.optionA, row.optionB, row.optionC].map((cell, ci) => (
                  <div key={ci} className="text-center">
                    <p className="text-xs font-semibold text-slate-600 mb-1">{stacks[ci].badge}</p>
                    <ScoreDots score={cell.score} />
                    <VerdictBadge label={cell.label} />
                    <p className="text-xs text-slate-500 mt-1 leading-tight">{cell.note}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
