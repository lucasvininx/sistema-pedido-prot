import { clsx } from 'clsx'
import type { ReactNode } from 'react'

type BadgeTone = 'green' | 'amber' | 'red' | 'gray' | 'blue'

const toneClasses: Record<BadgeTone, string> = {
  green: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
  amber: 'bg-orange-50 text-amber-800 ring-orange-100',
  red: 'bg-red-50 text-red-700 ring-red-200',
  gray: 'bg-stone-100 text-stone-600 ring-stone-200',
  blue: 'bg-sky-50 text-sky-700 ring-sky-100',
}

export function Badge({
  tone = 'gray',
  children,
  className,
}: {
  tone?: BadgeTone
  children: ReactNode
  className?: string
}) {
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold leading-none ring-1',
        toneClasses[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
