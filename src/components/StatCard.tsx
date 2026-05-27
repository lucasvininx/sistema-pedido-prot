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
    <section className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-stone-500">{label}</p>
          <p className="mt-2 text-3xl font-extrabold text-coal">{value}</p>
        </div>
        <span className="grid h-11 w-11 place-items-center rounded-lg bg-amber-50 text-ember">
          {icon}
        </span>
      </div>
      {hint && <p className="mt-3 text-sm text-stone-500">{hint}</p>}
    </section>
  )
}
