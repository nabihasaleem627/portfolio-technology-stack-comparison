import { stacks } from "../data/stackData";
import StackCard from "./StackCard";
import SectionHeader from "./SectionHeader";

export default function StacksSection() {
  return (
    <section id="stacks" className="py-20 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          eyebrow="Tasks 1 & 2"
          title="Three Stack Options"
          subtitle="From simplest to most powerful. Each card has five tabs: Overview, How to Build, Advantages, Disadvantages, and Trade-offs."
        />

        {/* Comparison summary pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {stacks.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 hover:bg-violet-50 hover:border-violet-300 px-4 py-2 text-sm font-medium text-slate-700 transition-colors shadow-sm"
            >
              <span>{s.icon}</span>
              <span>{s.badge}:</span>
              <span className="text-slate-500">{s.name.split(" + ")[0]}</span>
            </a>
          ))}
        </div>

        <div className="space-y-10">
          {stacks.map((stack) => (
            <StackCard key={stack.id} stack={stack} />
          ))}
        </div>
      </div>
    </section>
  );
}
