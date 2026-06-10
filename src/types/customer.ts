export type Plan = 'Starter' | 'Pro' | 'Enterprise'
export type Status = 'active' | 'pending' | 'inactive'

export interface Customer {
  id: string
  name: string
  email: string
  plan: Plan
  status: Status
  mrr: number
  joinedAt: string
  country: string
  avatar: string
  ordersCount: number
  totalSpent: number
}
