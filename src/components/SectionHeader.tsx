interface SectionHeaderProps {
  eyebrow: string
  title: string
  subtitle?: string
}

export default function SectionHeader({ eyebrow, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="text-center space-y-2 mb-10">
      <p className="text-sm font-semibold uppercase tracking-widest text-violet-600">{eyebrow}</p>
      <h2 className="text-3xl font-bold text-slate-900">{title}</h2>
      {subtitle && <p className="text-slate-500 max-w-2xl mx-auto text-base">{subtitle}</p>}
    </div>
  )
}
