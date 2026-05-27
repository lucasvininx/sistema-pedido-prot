import { X } from 'lucide-react'
import type { ReactNode } from 'react'
import { Button } from './Button'

export function Modal({
  title,
  children,
  onClose,
}: {
  title: string
  children: ReactNode
  onClose?: () => void
}) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-coal/55 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-auto rounded-lg bg-white shadow-panel">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-stone-200 bg-white px-5 py-4">
          <h2 className="text-xl font-extrabold text-coal">{title}</h2>
          {onClose && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Fechar modal"
              onClick={onClose}
            >
              <X className="h-5 w-5" />
            </Button>
          )}
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  )
}
