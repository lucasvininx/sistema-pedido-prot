import { Link, useSearchParams } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, ReceiptText } from 'lucide-react'
import { Badge } from '../components/Badge'
import { buttonClassName } from '../components/Button'
import { formatCurrency, formatDateTime } from '../lib/formatters'
import {
  customerOrderStatusLabels,
  fulfillmentLabels,
  paymentMethodLabels,
  paymentStatusLabels,
} from '../lib/labels'
import { useRestaurantStore } from '../hooks/useRestaurantStore'

export function OrderConfirmationPage() {
  const [searchParams] = useSearchParams()
  const { orders, settings } = useRestaurantStore()
  const orderId = searchParams.get('pedido')
  const order = orders.find((currentOrder) => currentOrder.id === orderId)

  if (!order) {
    return (
      <div className="min-h-screen bg-[#fbfaf7] px-4 py-8">
        <div className="mx-auto max-w-3xl rounded-lg border border-stone-200 bg-white p-8 text-center shadow-panel">
          <ReceiptText className="mx-auto h-12 w-12 text-ember" />
          <h1 className="mt-4 text-3xl font-extrabold text-coal">Pedido não encontrado</h1>
          <p className="mt-2 text-stone-600">Volte ao cardápio para iniciar um novo pedido.</p>
          <Link
            to="/"
            className={buttonClassName({ variant: 'primary', size: 'lg', className: 'mt-6' })}
          >
            Voltar ao cardápio
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#fbfaf7]">
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <section className="overflow-hidden rounded-lg border border-stone-200 bg-white shadow-panel">
          <div className="bg-coal px-5 py-7 text-white sm:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-amber-100 ring-1 ring-white/20">
                  <CheckCircle2 className="h-4 w-4" />
                  Pedido confirmado
                </p>
                <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">{order.number}</h1>
                <p className="mt-2 text-stone-200">
                  Obrigado, {order.customer.name}. Seu pedido foi enviado para {settings.name}.
                </p>
              </div>
              <Badge tone="amber" className="w-fit bg-white text-coal">
                {customerOrderStatusLabels[order.status]}
              </Badge>
            </div>
          </div>

          <div className="grid gap-6 p-5 sm:p-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <h2 className="text-xl font-extrabold text-coal">Resumo dos itens</h2>
              <div className="mt-4 space-y-3">
                {order.items.map((item) => (
                  <div
                    key={`${item.productId}-${item.name}`}
                    className="flex items-start justify-between gap-4 rounded-lg bg-stone-50 p-4"
                  >
                    <div>
                      <p className="font-semibold text-coal">{item.name}</p>
                      <p className="text-sm text-stone-500">Quantidade: {item.quantity}</p>
                    </div>
                    <p className="font-bold text-coal">
                      {formatCurrency(item.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <aside className="rounded-lg border border-stone-200 p-5">
              <h2 className="text-xl font-extrabold text-coal">Detalhes</h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-stone-500">Cliente</dt>
                  <dd className="text-right font-semibold text-coal">{order.customer.name}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-stone-500">Telefone</dt>
                  <dd className="text-right font-semibold text-coal">{order.customer.phone}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-stone-500">Atendimento</dt>
                  <dd className="text-right font-semibold text-coal">
                    {fulfillmentLabels[order.fulfillmentType]}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-stone-500">Pagamento</dt>
                  <dd className="text-right font-semibold text-coal">
                    {paymentMethodLabels[order.paymentMethod]}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-stone-500">Status pagamento</dt>
                  <dd className="text-right font-semibold text-coal">
                    {paymentStatusLabels[order.paymentStatus]}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-stone-500">Data</dt>
                  <dd className="text-right font-semibold text-coal">
                    {formatDateTime(order.createdAt)}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 space-y-2 border-t border-stone-200 pt-4 text-sm">
                <div className="flex justify-between text-stone-600">
                  <span>Subtotal</span>
                  <span>{formatCurrency(order.subtotal)}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Taxa de entrega</span>
                  <span>{formatCurrency(order.deliveryFee)}</span>
                </div>
                <div className="flex justify-between text-xl font-extrabold text-coal">
                  <span>Total</span>
                  <span>{formatCurrency(order.total)}</span>
                </div>
              </div>
            </aside>
          </div>

          <div className="flex flex-col gap-3 border-t border-stone-200 bg-stone-50 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <p className="text-sm font-semibold text-stone-600">
              Status inicial: {customerOrderStatusLabels[order.status]}
            </p>
            <Link to="/" className={buttonClassName({ variant: 'primary', size: 'md' })}>
              <ArrowLeft className="h-4 w-4" />
              Voltar ao cardápio
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}
