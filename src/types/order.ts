export type OrderStatus = 'completed' | 'processing' | 'cancelled' | 'refunded'

export interface Order {
  id: string
  customerId: string
  customerName: string
  product: string
  amount: number
  status: OrderStatus
  date: string
}
