import { create } from 'zustand'

interface UIStore {
  sidebarOpen: boolean
  theme: 'windows-xp' | 'windows-7' | 'classic'
  fontSize: number
  autoSaveInterval: number
  
  // Actions
  toggleSidebar: () => void
  setTheme: (theme: 'windows-xp' | 'windows-7' | 'classic') => void
  setFontSize: (size: number) => void
  setAutoSaveInterval: (interval: number) => void
}

export const useUIStore = create<UIStore>((set) => ({
  sidebarOpen: true,
  theme: 'windows-xp',
  fontSize: 14,
  autoSaveInterval: 5000,

  toggleSidebar: () => set(state => ({ sidebarOpen: !state.sidebarOpen })),
  setTheme: (theme) => set({ theme }),
  setFontSize: (fontSize) => set({ fontSize }),
  setAutoSaveInterval: (autoSaveInterval) => set({ autoSaveInterval })
}))
