import { create } from 'zustand'

interface UIState {
  sidebarOpen: boolean
  activeAlertCount: number
  setSidebarOpen: (open: boolean) => void
  setActiveAlertCount: (count: number) => void
  toggleSidebar: () => void
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  activeAlertCount: 8,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setActiveAlertCount: (count) => set({ activeAlertCount: count }),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
}))