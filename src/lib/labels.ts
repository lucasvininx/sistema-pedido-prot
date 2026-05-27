import type { FulfillmentType, OrderStatus, PaymentMethod, PaymentStatus } from '../types'

export const orderStatusLabels: Record<OrderStatus, string> = {
  received: 'Recebido',
  preparing: 'Em preparo',
  out_for_delivery: 'Saiu para entrega',
  completed: 'Concluído',
  cancelled: 'Cancelado',
}

export const customerOrderStatusLabels: Record<OrderStatus, string> = {
  received: 'Aguardando preparo',
  preparing: 'Em preparo',
  out_for_delivery: 'Saiu para entrega',
  completed: 'Concluído',
  cancelled: 'Cancelado',
}

export const paymentMethodLabels: Record<PaymentMethod, string> = {
  cash: 'Pagar na entrega',
  online: 'Mercado Pago online',
}

export const paymentStatusLabels: Record<PaymentStatus, string> = {
  pending: 'Pendente',
  approved: 'Aprovado',
  failed: 'Falhou',
}

export const fulfillmentLabels: Record<FulfillmentType, string> = {
  delivery: 'Entrega',
  pickup: 'Retirada',
}

export const orderStatusOptions: OrderStatus[] = [
  'received',
  'preparing',
  'out_for_delivery',
  'completed',
  'cancelled',
]
