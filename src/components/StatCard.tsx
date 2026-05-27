import type { ReactNode } from 'react'

export function StatCard({
  label,
  value,
  icon,
  hint,
}: {
  label: string
  value: string
  icon: ReactNode
  hint?: string
}) {
  return (
    <section className="rounded-lg border border-stone-200 bg-white p-5 shadow-panel">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">{label}</p>
          <p className="mt-2 text-2xl font-extrabold text-coal">{value}</p>
        </div>
        <span className="grid h-10 w-10 place-items-center rounded-lg bg-orange-50 text-ember">
          {icon}
        </span>
      </div>
      {hint && <p className="mt-3 text-sm text-stone-500">{hint}</p>}
    </section>
  )
}
