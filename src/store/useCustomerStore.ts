import { create } from 'zustand'
import { Customer } from '../types/customer'
import { customers as initialCustomers } from '../data/customers'

interface CustomerStore {
  customers: Customer[]
  searchQuery: string
  setSearchQuery: (q: string) => void
  getFiltered: () => Customer[]
}

export const useCustomerStore = create<CustomerStore>()((set, get) => ({
  customers: initialCustomers,
  searchQuery: '',
  setSearchQuery: (q) => set({ searchQuery: q }),
  getFiltered: () => {
    const { customers, searchQuery } = get()
    if (!searchQuery) return customers
    const q = searchQuery.toLowerCase()
    return customers.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.plan.toLowerCase().includes(q)
    )
  },
}))
