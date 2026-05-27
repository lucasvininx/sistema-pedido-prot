import { Badge } from './Badge'
import { orderStatusLabels, paymentStatusLabels } from '../lib/labels'
import type { OrderStatus, PaymentStatus } from '../types'

const orderTone: Record<OrderStatus, 'green' | 'amber' | 'red' | 'gray' | 'blue'> = {
  received: 'amber',
  preparing: 'blue',
  out_for_delivery: 'amber',
  completed: 'green',
  cancelled: 'red',
}

const paymentTone: Record<PaymentStatus, 'green' | 'amber' | 'red' | 'gray' | 'blue'> = {
  pending: 'amber',
  approved: 'green',
  failed: 'red',
}

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return <Badge tone={orderTone[status]}>{orderStatusLabels[status]}</Badge>
}

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  return <Badge tone={paymentTone[status]}>{paymentStatusLabels[status]}</Badge>
}
