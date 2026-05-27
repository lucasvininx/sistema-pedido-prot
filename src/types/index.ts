export type Product = {
  id: string
  name: string
  description: string
  price: number
  imageUrl: string
  available: boolean
  tags: string[]
}

export type CartItem = {
  productId: string
  quantity: number
}

export type Customer = {
  name: string
  phone: string
  address: string
}

export type FulfillmentType = 'delivery' | 'pickup'

export type PaymentMethod = 'cash' | 'online'

export type PaymentStatus = 'pending' | 'approved' | 'failed'

export type OrderStatus =
  | 'received'
  | 'preparing'
  | 'out_for_delivery'
  | 'completed'
  | 'cancelled'

export type OrderItem = {
  productId: string
  name: string
  price: number
  quantity: number
}

export type Order = {
  id: string
  number: string
  customer: Customer
  items: OrderItem[]
  notes: string
  fulfillmentType: FulfillmentType
  subtotal: number
  deliveryFee: number
  total: number
  paymentMethod: PaymentMethod
  paymentStatus: PaymentStatus
  status: OrderStatus
  createdAt: string
}

export type RestaurantSettings = {
  name: string
  whatsapp: string
  openingHours: string
  deliveryFee: number
  preparationTime: string
  mercadoPagoKey: string
}
