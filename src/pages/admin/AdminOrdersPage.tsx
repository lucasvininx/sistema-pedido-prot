import { useState } from 'react'
import { ClipboardList, Eye, MapPin, Phone, User } from 'lucide-react'
import { Button } from '../../components/Button'
import { Modal } from '../../components/Modal'
import { OrderStatusBadge, PaymentStatusBadge } from '../../components/OrderStatusBadge'
import { formatCurrency, formatDateTime } from '../../lib/formatters'
import {
  fulfillmentLabels,
  orderStatusLabels,
  orderStatusOptions,
  paymentMethodLabels,
} from '../../lib/labels'
import { useRestaurantStore } from '../../hooks/useRestaurantStore'
import type { OrderStatus } from '../../types'

export function AdminOrdersPage() {
  const { orders, updateOrderStatus } = useRestaurantStore()
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null)
  const selectedOrder = orders.find((order) => order.id === selectedOrderId)

  const handleStatusChange = (orderId: string, status: OrderStatus) => {
    updateOrderStatus(orderId, status)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-ember">Operação</p>
          <h1 className="mt-1 text-2xl font-extrabold text-coal sm:text-3xl">Gestão de pedidos</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-600">
            Acompanhe pedidos recebidos, pagamentos e andamento da cozinha.
          </p>
        </div>
        <div className="inline-flex w-fit items-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-semibold text-coal ring-1 ring-stone-200">
          <ClipboardList className="h-4 w-4 text-ember" />
          {orders.length} pedidos
        </div>
      </div>

      <section className="rounded-lg border border-stone-200 bg-white shadow-panel">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1080px] text-left text-sm">
            <thead className="bg-stone-50 text-xs uppercase text-stone-500">
              <tr>
                <th className="px-5 py-3">Pedido</th>
                <th className="px-5 py-3">Cliente</th>
                <th className="px-5 py-3">Endereço</th>
                <th className="px-5 py-3">Itens</th>
                <th className="px-5 py-3">Pagamento</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Total</th>
                <th className="px-5 py-3">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {orders.map((order) => (
                <tr key={order.id} className="align-top hover:bg-stone-50">
                  <td className="px-5 py-4">
                    <div className="font-extrabold text-coal">{order.number}</div>
                    <div className="text-xs text-stone-500">{formatDateTime(order.createdAt)}</div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="font-semibold text-coal">{order.customer.name}</div>
                    <div className="text-xs text-stone-500">{order.customer.phone}</div>
                  </td>
                  <td className="max-w-56 px-5 py-4 text-stone-600">
                    <div className="font-semibold text-coal">
                      {fulfillmentLabels[order.fulfillmentType]}
                    </div>
                    <div className="mt-1 leading-5">{order.customer.address}</div>
                  </td>
                  <td className="max-w-64 px-5 py-4">
                    <div className="space-y-1 text-stone-600">
                      {order.items.map((item) => (
                        <div key={`${order.id}-${item.productId}`}>
                          {item.quantity}x {item.name}
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="mb-1 text-stone-600">
                      {paymentMethodLabels[order.paymentMethod]}
                    </div>
                    <PaymentStatusBadge status={order.paymentStatus} />
                  </td>
                  <td className="px-5 py-4">
                    <div className="mb-2">
                      <OrderStatusBadge status={order.status} />
                    </div>
                    <select
                      value={order.status}
                      onChange={(event) =>
                        handleStatusChange(order.id, event.target.value as OrderStatus)
                      }
                      className="h-10 rounded-lg border border-stone-200 bg-white px-3 text-sm font-semibold text-coal outline-none focus:border-ember focus:ring-2 focus:ring-ember/20"
                    >
                      {orderStatusOptions.map((status) => (
                        <option key={status} value={status}>
                          {orderStatusLabels[status]}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-5 py-4 text-right font-extrabold text-coal">
                    {formatCurrency(order.total)}
                  </td>
                  <td className="px-5 py-4">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedOrderId(order.id)}
                    >
                      <Eye className="h-4 w-4" />
                      Detalhes
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {selectedOrder && (
        <Modal title={`Pedido ${selectedOrder.number}`} onClose={() => setSelectedOrderId(null)}>
          <div className="grid gap-5">
            <section className="grid gap-3 rounded-lg bg-stone-50 p-4 sm:grid-cols-3">
              <div className="flex gap-3">
                <User className="h-5 w-5 shrink-0 text-ember" />
                <div>
                  <p className="text-xs font-semibold uppercase text-stone-500">Cliente</p>
                  <p className="font-bold text-coal">{selectedOrder.customer.name}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Phone className="h-5 w-5 shrink-0 text-ember" />
                <div>
                  <p className="text-xs font-semibold uppercase text-stone-500">Telefone</p>
                  <p className="font-bold text-coal">{selectedOrder.customer.phone}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-ember" />
                <div>
                  <p className="text-xs font-semibold uppercase text-stone-500">Endereço</p>
                  <p className="font-bold text-coal">{selectedOrder.customer.address}</p>
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-lg font-extrabold text-coal">Itens pedidos</h3>
              <div className="mt-3 space-y-2">
                {selectedOrder.items.map((item) => (
                  <div
                    key={`${selectedOrder.id}-detail-${item.productId}`}
                    className="flex items-center justify-between gap-3 rounded-lg border border-stone-200 p-3"
                  >
                    <div>
                      <p className="font-semibold text-coal">{item.name}</p>
                      <p className="text-sm text-stone-500">
                        {item.quantity} x {formatCurrency(item.price)}
                      </p>
                    </div>
                    <p className="font-extrabold text-coal">
                      {formatCurrency(item.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="grid gap-4 rounded-lg border border-stone-200 p-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase text-stone-500">Observações</p>
                <p className="mt-1 text-sm leading-6 text-coal">
                  {selectedOrder.notes || 'Sem observações.'}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase text-stone-500">Pagamento</p>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-coal">
                    {paymentMethodLabels[selectedOrder.paymentMethod]}
                  </span>
                  <PaymentStatusBadge status={selectedOrder.paymentStatus} />
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase text-stone-500">Atendimento</p>
                <p className="mt-1 text-sm font-semibold text-coal">
                  {fulfillmentLabels[selectedOrder.fulfillmentType]}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase text-stone-500">Total</p>
                <p className="mt-1 text-xl font-extrabold text-coal">
                  {formatCurrency(selectedOrder.total)}
                </p>
              </div>
            </section>

            <section>
              <h3 className="text-lg font-extrabold text-coal">Atualizar status</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {orderStatusOptions.map((status) => (
                  <Button
                    key={status}
                    type="button"
                    variant={selectedOrder.status === status ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => handleStatusChange(selectedOrder.id, status)}
                  >
                    {orderStatusLabels[status]}
                  </Button>
                ))}
              </div>
            </section>
          </div>
        </Modal>
      )}
    </div>
  )
}
