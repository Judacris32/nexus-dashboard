import { create } from 'zustand'

interface UIStore {
  sidebarOpen: boolean
  selectedCustomerId: string | null
  setSidebarOpen: (open: boolean) => void
  setSelectedCustomerId: (id: string | null) => void
}

export const useUIStore = create<UIStore>((set) => ({
  sidebarOpen: true,
  selectedCustomerId: null,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setSelectedCustomerId: (id) => set({ selectedCustomerId: id }),
}))
