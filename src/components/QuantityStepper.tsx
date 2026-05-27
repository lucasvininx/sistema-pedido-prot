import { Minus, Plus } from 'lucide-react'
import { Button } from './Button'

export function QuantityStepper({
  value,
  onChange,
}: {
  value: number
  onChange: (value: number) => void
}) {
  return (
    <div className="grid h-9 grid-cols-[36px_40px_36px] items-center overflow-hidden rounded-lg border border-stone-200 bg-white">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="h-9 w-9 rounded-none"
        aria-label="Diminuir quantidade"
        onClick={() => onChange(value - 1)}
      >
        <Minus className="h-4 w-4" />
      </Button>
      <span className="text-center text-sm font-semibold text-coal">{value}</span>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="h-9 w-9 rounded-none"
        aria-label="Aumentar quantidade"
        onClick={() => onChange(value + 1)}
      >
        <Plus className="h-4 w-4" />
      </Button>
    </div>
  )
}
