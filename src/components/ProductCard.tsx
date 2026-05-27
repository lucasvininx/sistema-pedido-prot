import { CheckCircle2, Lock, ShoppingCart } from 'lucide-react'
import { Badge } from './Badge'
import { Button } from './Button'
import { formatCurrency } from '../lib/formatters'
import type { Product } from '../types'

export function ProductCard({
  product,
  onAdd,
}: {
  product: Product
  onAdd: (productId: string) => void
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft">
      <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {!product.available && (
          <div className="absolute inset-0 grid place-items-center bg-coal/60 px-5 text-center text-white">
            <div>
              <Lock className="mx-auto mb-2 h-7 w-7" />
              <p className="text-sm font-semibold">Indisponível no momento</p>
            </div>
          </div>
        )}
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {product.tags.slice(0, 2).map((tag) => (
            <Badge key={tag} tone="amber" className="bg-white/95">
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-4">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-bold leading-snug text-coal">{product.name}</h3>
            <Badge tone={product.available ? 'green' : 'red'}>
              {product.available ? 'Disponível' : 'Offline'}
            </Badge>
          </div>
          <p className="min-h-12 text-sm leading-6 text-stone-600">{product.description}</p>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase text-stone-500">Preço</p>
            <p className="text-xl font-extrabold text-tomato">{formatCurrency(product.price)}</p>
          </div>
          <Button
            type="button"
            disabled={!product.available}
            onClick={() => onAdd(product.id)}
            variant={product.available ? 'primary' : 'outline'}
            className="shrink-0"
          >
            {product.available ? (
              <ShoppingCart className="h-4 w-4" />
            ) : (
              <CheckCircle2 className="h-4 w-4" />
            )}
            Adicionar
          </Button>
        </div>
      </div>
    </article>
  )
}
