import { Link } from 'react-router-dom'
import { ShoppingBag, Trash2 } from 'lucide-react'
import { Button, buttonClassName } from './Button'
import { QuantityStepper } from './QuantityStepper'
import { formatCurrency } from '../lib/formatters'
import { useRestaurantStore } from '../hooks/useRestaurantStore'

export function CartSummary({
  showCheckoutButton = true,
  compact = false,
}: {
  showCheckoutButton?: boolean
  compact?: boolean
}) {
  const {
    cartDetails,
    cartSubtotal,
    settings,
    updateCartQuantity,
    removeFromCart,
  } = useRestaurantStore()
  const simulatedTotal = cartSubtotal > 0 ? cartSubtotal + settings.deliveryFee : 0

  return (
    <aside className="rounded-lg border border-stone-200 bg-white p-5 shadow-panel">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">Seu pedido</p>
          <h2 className="text-lg font-extrabold text-coal">Carrinho</h2>
        </div>
        <span className="grid h-10 w-10 place-items-center rounded-lg bg-orange-50 text-ember">
          <ShoppingBag className="h-5 w-5" />
        </span>
      </div>

      {cartDetails.length === 0 ? (
        <div className="rounded-lg border border-dashed border-stone-300 bg-stone-50 p-5 text-center">
          <p className="text-sm font-semibold text-coal">Nenhum item adicionado</p>
          <p className="mt-1 text-sm text-stone-500">Escolha uma marmita para iniciar o pedido.</p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="space-y-3">
            {cartDetails.map((item) => (
              <div
                key={item.productId}
                className="grid gap-3 rounded-lg border border-stone-200 bg-white p-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold leading-snug text-coal">{item.product.name}</p>
                    <p className="text-sm text-stone-500">{formatCurrency(item.product.price)}</p>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 text-stone-500 hover:text-tomato"
                    aria-label={`Remover ${item.product.name}`}
                    onClick={() => removeFromCart(item.productId)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <QuantityStepper
                    value={item.quantity}
                    onChange={(quantity) => updateCartQuantity(item.productId, quantity)}
                  />
                  <p className="font-bold text-coal">
                    {formatCurrency(item.product.price * item.quantity)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-2 border-t border-stone-200 pt-4 text-sm">
            <div className="flex justify-between text-stone-600">
              <span>Subtotal</span>
              <span>{formatCurrency(cartSubtotal)}</span>
            </div>
            <div className="flex justify-between text-stone-600">
              <span>Taxa de entrega</span>
              <span>{formatCurrency(settings.deliveryFee)}</span>
            </div>
            <div className="flex justify-between pt-1 text-lg font-extrabold text-coal">
              <span>Total estimado</span>
              <span>{formatCurrency(simulatedTotal)}</span>
            </div>
          </div>

          {showCheckoutButton && (
            <Link
              to="/checkout"
              className={buttonClassName({ variant: 'primary', size: 'lg', className: 'w-full' })}
            >
              Finalizar pedido
            </Link>
          )}

          {compact && (
            <p className="text-center text-xs text-stone-500">
              A taxa final muda para retirada no checkout.
            </p>
          )}
        </div>
      )}
    </aside>
  )
}
