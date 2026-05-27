import type { Order, Product, RestaurantSettings } from '../types'

export const mockProducts: Product[] = [
  {
    id: 'frango-grelhado',
    name: 'Marmita de Frango Grelhado',
    description: 'Arroz soltinho, feijão carioca, frango grelhado, legumes e salada fresca.',
    price: 24.9,
    imageUrl:
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80',
    available: true,
    tags: ['Mais vendida', 'Leve'],
  },
  {
    id: 'bife-acebolado',
    name: 'Marmita de Bife Acebolado',
    description: 'Bife acebolado, arroz, feijão, farofa artesanal e batata rústica.',
    price: 28.9,
    imageUrl:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80',
    available: true,
    tags: ['Clássica'],
  },
  {
    id: 'parmegiana',
    name: 'Marmita de Parmegiana',
    description: 'Filé à parmegiana, arroz branco, fritas crocantes e molho da casa.',
    price: 31.9,
    imageUrl:
      'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=900&q=80',
    available: true,
    tags: ['Especial'],
  },
  {
    id: 'fit',
    name: 'Marmita Fit',
    description: 'Frango em cubos, arroz integral, brócolis, cenoura e mix de folhas.',
    price: 26.9,
    imageUrl:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80',
    available: true,
    tags: ['Integral', 'Fit'],
  },
  {
    id: 'feijoada',
    name: 'Marmita de Feijoada',
    description: 'Feijoada completa, arroz, couve, farofa, vinagrete e laranja.',
    price: 34.9,
    imageUrl:
      'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80',
    available: false,
    tags: ['Sexta-feira'],
  },
  {
    id: 'vegetariana',
    name: 'Marmita Vegetariana',
    description: 'Arroz com lentilha, legumes assados, purê de abóbora e salada colorida.',
    price: 25.9,
    imageUrl:
      'https://images.unsplash.com/photo-1569058242567-93de6f36f8eb?auto=format&fit=crop&w=900&q=80',
    available: true,
    tags: ['Vegetariana'],
  },
]

export const mockSettings: RestaurantSettings = {
  name: 'Brasa & Sabor Marmitaria',
  whatsapp: '(11) 98888-2024',
  openingHours: 'Segunda a sábado, das 10h30 às 15h',
  deliveryFee: 7,
  preparationTime: '35 a 45 min',
  mercadoPagoKey: 'APP_USR-********-****-****-mock',
}

const todayAt = (hour: number, minute = 0) => {
  const date = new Date()
  date.setHours(hour, minute, 0, 0)
  return date.toISOString()
}

export const mockOrders: Order[] = [
  {
    id: 'pedido-1008',
    number: '#1008',
    customer: {
      name: 'Camila Andrade',
      phone: '(11) 97777-1212',
      address: 'Rua das Palmeiras, 120 - Centro',
    },
    items: [
      { productId: 'frango-grelhado', name: 'Marmita de Frango Grelhado', price: 24.9, quantity: 2 },
      { productId: 'vegetariana', name: 'Marmita Vegetariana', price: 25.9, quantity: 1 },
    ],
    notes: 'Enviar talheres e molho separado.',
    fulfillmentType: 'delivery',
    subtotal: 75.7,
    deliveryFee: 7,
    total: 82.7,
    paymentMethod: 'online',
    paymentStatus: 'approved',
    status: 'preparing',
    createdAt: todayAt(11, 15),
  },
  {
    id: 'pedido-1007',
    number: '#1007',
    customer: {
      name: 'Rafael Lima',
      phone: '(11) 96666-9090',
      address: 'Retirada no balcão',
    },
    items: [{ productId: 'parmegiana', name: 'Marmita de Parmegiana', price: 31.9, quantity: 1 }],
    notes: 'Sem cebola na salada.',
    fulfillmentType: 'pickup',
    subtotal: 31.9,
    deliveryFee: 0,
    total: 31.9,
    paymentMethod: 'cash',
    paymentStatus: 'pending',
    status: 'received',
    createdAt: todayAt(10, 48),
  },
  {
    id: 'pedido-1006',
    number: '#1006',
    customer: {
      name: 'Marina Costa',
      phone: '(11) 95555-4545',
      address: 'Av. Brasil, 875 - Jardim América',
    },
    items: [
      { productId: 'bife-acebolado', name: 'Marmita de Bife Acebolado', price: 28.9, quantity: 1 },
      { productId: 'fit', name: 'Marmita Fit', price: 26.9, quantity: 1 },
    ],
    notes: '',
    fulfillmentType: 'delivery',
    subtotal: 55.8,
    deliveryFee: 7,
    total: 62.8,
    paymentMethod: 'online',
    paymentStatus: 'approved',
    status: 'completed',
    createdAt: todayAt(9, 35),
  },
]
