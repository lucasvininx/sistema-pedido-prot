import {
  createContext,
  useEffect,
  useContext,
  type ReactNode,
} from 'react'
import { mockOrders, mockProducts, mockSettings } from '../data/mockData'
import type {
  CartItem,
  Customer,
  FulfillmentType,
  Order,
  OrderStatus,
  PaymentMethod,
  PaymentStatus,
  Product,
  RestaurantSettings,
} from '../types'
import { useLocalStorageState } from './useLocalStorage'

type CartDetail = CartItem & {
  product: Product
}

type CreateOrderInput = {
  customer: Customer
  notes: string
  fulfillmentType: FulfillmentType
  paymentMethod: PaymentMethod
  paymentStatus: PaymentStatus
}

type RestaurantContextValue = {
  products: Product[]
  orders: Order[]
  settings: RestaurantSettings
  cartItems: CartItem[]
  cartDetails: CartDetail[]
  cartCount: number
  cartSubtotal: number
  addToCart: (productId: string) => void
  updateCartQuantity: (productId: string, quantity: number) => void
  removeFromCart: (productId: string) => void
  clearCart: () => void
  setProductAvailability: (productId: string, available: boolean) => void
  createOrder: (input: CreateOrderInput) => Order
  updateOrderStatus: (orderId: string, status: OrderStatus) => void
  updateSettings: (settings: RestaurantSettings) => void
}

const RestaurantContext = createContext<RestaurantContextValue | null>(null)

const storageKeys = {
  products: 'brasa_products',
  orders: 'brasa_orders',
  settings: 'brasa_settings',
  cart: 'brasa_cart',
}

const makeOrderNumber = () => `#${Math.floor(1000 + Math.random() * 9000)}`

export function RestaurantProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useLocalStorageState<Product[]>(
    storageKeys.products,
    mockProducts,
  )
  const [orders, setOrders] = useLocalStorageState<Order[]>(storageKeys.orders, mockOrders)
  const [settings, setSettings] = useLocalStorageState<RestaurantSettings>(
    storageKeys.settings,
    mockSettings,
  )
  const [cartItems, setCartItems] = useLocalStorageState<CartItem[]>(storageKeys.cart, [])

  useEffect(() => {
    setProducts((currentProducts) => {
      const syncedProducts = mockProducts.map((mockProduct) => {
        const storedProduct = currentProducts.find((product) => product.id === mockProduct.id)
        return storedProduct ? { ...mockProduct, available: storedProduct.available } : mockProduct
      })

      const hasChanged =
        syncedProducts.length !== currentProducts.length ||
        syncedProducts.some((product, index) => {
          const currentProduct = currentProducts[index]
          return (
            !currentProduct ||
            currentProduct.id !== product.id ||
            currentProduct.name !== product.name ||
            currentProduct.description !== product.description ||
            currentProduct.price !== product.price ||
            currentProduct.imageUrl !== product.imageUrl ||
            currentProduct.available !== product.available ||
            currentProduct.tags.join('|') !== product.tags.join('|')
          )
        })

      return hasChanged ? syncedProducts : currentProducts
    })
  }, [setProducts])

  const cartDetails = cartItems
    .map((item) => {
      const product = products.find((currentProduct) => currentProduct.id === item.productId)
      return product ? { ...item, product } : null
    })
    .filter((item): item is CartDetail => Boolean(item))

  const cartSubtotal = cartDetails.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  )
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)

  const addToCart = (productId: string) => {
    const product = products.find((currentProduct) => currentProduct.id === productId)
    if (!product?.available) return

    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.productId === productId)
      if (!existingItem) return [...currentItems, { productId, quantity: 1 }]

      return currentItems.map((item) =>
        item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item,
      )
    })
  }

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }

    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.productId === productId ? { ...item, quantity } : item,
      ),
    )
  }

  const removeFromCart = (productId: string) => {
    setCartItems((currentItems) => currentItems.filter((item) => item.productId !== productId))
  }

  const clearCart = () => setCartItems([])

  const setProductAvailability = (productId: string, available: boolean) => {
    setProducts((currentProducts) =>
      currentProducts.map((product) =>
        product.id === productId ? { ...product, available } : product,
      ),
    )
  }

  const createOrder = ({
    customer,
    notes,
    fulfillmentType,
    paymentMethod,
    paymentStatus,
  }: CreateOrderInput) => {
    const deliveryFee = fulfillmentType === 'delivery' ? settings.deliveryFee : 0
    const normalizedCustomer = {
      ...customer,
      address: fulfillmentType === 'pickup' ? 'Retirada no balcão' : customer.address,
    }
    const order: Order = {
      id: `pedido-${Date.now()}`,
      number: makeOrderNumber(),
      customer: normalizedCustomer,
      items: cartDetails.map((item) => ({
        productId: item.productId,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
      })),
      notes,
      fulfillmentType,
      subtotal: cartSubtotal,
      deliveryFee,
      total: cartSubtotal + deliveryFee,
      paymentMethod,
      paymentStatus,
      status: 'received',
      createdAt: new Date().toISOString(),
    }

    setOrders((currentOrders) => [order, ...currentOrders])
    clearCart()
    return order
  }

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((currentOrders) =>
      currentOrders.map((order) => (order.id === orderId ? { ...order, status } : order)),
    )
  }

  const updateSettings = (nextSettings: RestaurantSettings) => setSettings(nextSettings)

  return (
    <RestaurantContext.Provider
      value={{
        products,
        orders,
        settings,
        cartItems,
        cartDetails,
        cartCount,
        cartSubtotal,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        setProductAvailability,
        createOrder,
        updateOrderStatus,
        updateSettings,
      }}
    >
      {children}
    </RestaurantContext.Provider>
  )
}

export function useRestaurantStore() {
  const context = useContext(RestaurantContext)
  if (!context) {
    throw new Error('useRestaurantStore must be used inside RestaurantProvider')
  }

  return context
}
