import { Order } from '../types/order'

export const orders: Order[] = [
  { id: 'ORD-1094', customerId: 'c1', customerName: 'Amara Nwosu', product: 'Enterprise Plan', amount: 1200, status: 'completed', date: '2026-06-05' },
  { id: 'ORD-1093', customerId: 'c4', customerName: 'Sola Eze', product: 'Pro Plan', amount: 490, status: 'completed', date: '2026-06-05' },
  { id: 'ORD-1092', customerId: 'c3', customerName: 'Kolade Balogun', product: 'Starter Plan', amount: 99, status: 'processing', date: '2026-06-04' },
  { id: 'ORD-1091', customerId: 'c8', customerName: 'Emeka Okonkwo', product: 'Enterprise Plan', amount: 1200, status: 'completed', date: '2026-06-04' },
  { id: 'ORD-1090', customerId: 'c5', customerName: 'Chidi Obi', product: 'Add-on Pack', amount: 299, status: 'refunded', date: '2026-06-03' },
  { id: 'ORD-1089', customerId: 'c2', customerName: 'Temi Adeleke', product: 'Pro Plan', amount: 490, status: 'completed', date: '2026-06-03' },
  { id: 'ORD-1088', customerId: 'c9', customerName: 'Aisha Bello', product: 'Pro Plan', amount: 490, status: 'completed', date: '2026-06-02' },
  { id: 'ORD-1087', customerId: 'c6', customerName: 'Fola Martins', product: 'Starter Plan', amount: 99, status: 'processing', date: '2026-06-02' },
  { id: 'ORD-1086', customerId: 'c7', customerName: 'Ngozi Ibe', product: 'Pro Plan', amount: 490, status: 'cancelled', date: '2026-06-01' },
  { id: 'ORD-1085', customerId: 'c10', customerName: 'Yemi Alabi', product: 'Starter Plan', amount: 99, status: 'completed', date: '2026-06-01' },
]
