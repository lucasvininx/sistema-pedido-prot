import { Eye, EyeOff, Power, PowerOff } from 'lucide-react'
import { Badge } from '../../components/Badge'
import { Button } from '../../components/Button'
import { formatCurrency } from '../../lib/formatters'
import { useRestaurantStore } from '../../hooks/useRestaurantStore'

export function AdminProductsPage() {
  const { products, setProductAvailability } = useRestaurantStore()

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-ember">Cardápio fixo</p>
        <h1 className="mt-1 text-2xl font-extrabold text-coal sm:text-3xl">Gestão de pratos</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-600">
          Controle quais marmitas aparecem online no cardápio público.
        </p>
      </div>

      <section className="grid gap-3">
        {products.map((product) => (
          <article
            key={product.id}
            className="grid gap-4 rounded-lg border border-stone-200 bg-white p-4 shadow-panel lg:grid-cols-[104px_1fr_190px]"
          >
            <img
              src={product.imageUrl}
              alt={product.name}
              className="h-28 w-full rounded-lg object-cover lg:h-full"
            />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-extrabold text-coal">{product.name}</h2>
                <Badge tone={product.available ? 'green' : 'red'}>
                  {product.available ? 'Online' : 'Offline'}
                </Badge>
              </div>
              <p className="mt-2 text-sm leading-6 text-stone-600">{product.description}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="font-extrabold text-coal">{formatCurrency(product.price)}</span>
                {product.tags.map((tag) => (
                  <Badge key={tag} tone="gray">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="grid content-center gap-2">
              <Button
                type="button"
                variant={product.available ? 'outline' : 'primary'}
                onClick={() => setProductAvailability(product.id, true)}
                disabled={product.available}
              >
                <Power className="h-4 w-4" />
                Colocar online
              </Button>
              <Button
                type="button"
                variant={product.available ? 'danger' : 'outline'}
                onClick={() => setProductAvailability(product.id, false)}
                disabled={!product.available}
              >
                <PowerOff className="h-4 w-4" />
                Tirar do ar
              </Button>
              <div className="flex items-center justify-center gap-2 rounded-lg bg-stone-50 px-3 py-2 text-xs font-semibold text-stone-600">
                {product.available ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                {product.available ? 'Visível no cardápio' : 'Bloqueado para venda'}
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
