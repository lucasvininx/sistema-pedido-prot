import { Link } from 'react-router-dom'
import { CheckCircle2, ChefHat, Clock3, DollarSign, ReceiptText } from 'lucide-react'
import { OrderStatusBadge, PaymentStatusBadge } from '../../components/OrderStatusBadge'
import { StatCard } from '../../components/StatCard'
import { formatCurrency, formatDateTime } from '../../lib/formatters'
import { fulfillmentLabels, paymentMethodLabels } from '../../lib/labels'
import { useRestaurantStore } from '../../hooks/useRestaurantStore'

export function AdminDashboardPage() {
  const { orders } = useRestaurantStore()
  const today = new Date().toDateString()
  const todayOrders = orders.filter((order) => new Date(order.createdAt).toDateString() === today)
  const pendingOrders = todayOrders.filter((order) => order.status === 'received')
  const preparingOrders = todayOrders.filter((order) => order.status === 'preparing')
  const completedOrders = todayOrders.filter((order) => order.status === 'completed')
  const revenue = todayOrders
    .filter((order) => order.status !== 'cancelled')
    .reduce((total, order) => total + order.total, 0)

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-ember">Visão geral</p>
          <h1 className="mt-1 text-2xl font-extrabold text-coal sm:text-3xl">Dashboard</h1>
        </div>
        <Link
          to="/admin/pedidos"
          className="rounded-lg bg-coal px-4 py-2.5 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-tomato"
        >
          Ver pedidos
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard
          label="Pedidos do dia"
          value={String(todayOrders.length)}
          icon={<ReceiptText className="h-5 w-5" />}
          hint="Pedidos recebidos hoje"
        />
        <StatCard
          label="Pendentes"
          value={String(pendingOrders.length)}
          icon={<Clock3 className="h-5 w-5" />}
        />
        <StatCard
          label="Em preparo"
          value={String(preparingOrders.length)}
          icon={<ChefHat className="h-5 w-5" />}
        />
        <StatCard
          label="Concluídos"
          value={String(completedOrders.length)}
          icon={<CheckCircle2 className="h-5 w-5" />}
        />
        <StatCard
          label="Faturamento"
          value={formatCurrency(revenue)}
          icon={<DollarSign className="h-5 w-5" />}
        />
      </div>

      <section className="rounded-lg border border-stone-200 bg-white shadow-panel">
        <div className="flex items-center justify-between gap-4 border-b border-stone-200 px-5 py-4">
          <h2 className="text-lg font-extrabold text-coal">Pedidos recentes</h2>
          <span className="text-sm font-semibold text-stone-500">{orders.length} no total</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="bg-stone-50 text-xs uppercase text-stone-500">
              <tr>
                <th className="px-5 py-3">Pedido</th>
                <th className="px-5 py-3">Cliente</th>
                <th className="px-5 py-3">Atendimento</th>
                <th className="px-5 py-3">Pagamento</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {orders.slice(0, 6).map((order) => (
                <tr key={order.id} className="hover:bg-stone-50">
                  <td className="px-5 py-4">
                    <div className="font-extrabold text-coal">{order.number}</div>
                    <div className="text-xs text-stone-500">{formatDateTime(order.createdAt)}</div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="font-semibold text-coal">{order.customer.name}</div>
                    <div className="text-xs text-stone-500">{order.customer.phone}</div>
                  </td>
                  <td className="px-5 py-4 text-stone-600">
                    {fulfillmentLabels[order.fulfillmentType]}
                  </td>
                  <td className="px-5 py-4">
                    <div className="mb-1 text-stone-600">
                      {paymentMethodLabels[order.paymentMethod]}
                    </div>
                    <PaymentStatusBadge status={order.paymentStatus} />
                  </td>
                  <td className="px-5 py-4">
                    <OrderStatusBadge status={order.status} />
                  </td>
                  <td className="px-5 py-4 text-right font-extrabold text-coal">
                    {formatCurrency(order.total)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
