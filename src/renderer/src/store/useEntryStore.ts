import { create } from 'zustand'

interface Entry {
  id: number
  syncId: string
  title: string
  content: string
  createdAt: string
  updatedAt: string
  wordCount: number
  charCount: number
  isFavorite: boolean
  mood?: string
  weather?: string
}

interface EntryStore {
  entries: Entry[]
  currentEntry: Entry | null
  loading: boolean
  error: string | null
  
  // Actions
  loadEntries: () => Promise<void>
  createEntry: (title: string, content: string) => Promise<void>
  updateEntry: (id: number, updates: Partial<Entry>) => Promise<void>
  deleteEntry: (id: number) => Promise<void>
  setCurrentEntry: (entry: Entry | null) => void
  clearError: () => void
}

export const useEntryStore = create<EntryStore>((set) => ({
  entries: [],
  currentEntry: null,
  loading: false,
  error: null,

  loadEntries: async () => {
    set({ loading: true, error: null })
    try {
      const result = await window.api.listEntries({ 
        limit: 1000,
        orderBy: 'createdAt',
        orderDirection: 'DESC'
      })
      
      if (result.success) {
        set({ entries: result.data, loading: false })
      } else {
        set({ error: result.error, loading: false })
      }
    } catch (error) {
      set({ error: (error as Error).message, loading: false })
    }
  },

  createEntry: async (title: string, content: string) => {
    set({ loading: true, error: null })
    try {
      const result = await window.api.createEntry({ title, content })
      
      if (result.success) {
        const newEntry = result.data
        set(state => ({
          entries: [newEntry, ...state.entries],
          currentEntry: newEntry,
          loading: false
        }))
      } else {
        set({ error: result.error, loading: false })
      }
    } catch (error) {
      set({ error: (error as Error).message, loading: false })
    }
  },

  updateEntry: async (id: number, updates: Partial<Entry>) => {
    set({ loading: true, error: null })
    try {
      const result = await window.api.updateEntry({ id, ...updates })
      
      if (result.success) {
        set(state => ({
          entries: state.entries.map(e => 
            e.id === id ? { ...e, ...updates, updatedAt: new Date().toISOString() } : e
          ),
          currentEntry: state.currentEntry?.id === id 
            ? { ...state.currentEntry, ...updates, updatedAt: new Date().toISOString() }
            : state.currentEntry,
          loading: false
        }))
      } else {
        set({ error: result.error, loading: false })
      }
    } catch (error) {
      set({ error: (error as Error).message, loading: false })
    }
  },

  deleteEntry: async (id: number) => {
    set({ loading: true, error: null })
    try {
      const result = await window.api.deleteEntry(id)
      
      if (result.success) {
        set(state => ({
          entries: state.entries.filter(e => e.id !== id),
          currentEntry: state.currentEntry?.id === id ? null : state.currentEntry,
          loading: false
        }))
      } else {
        set({ error: result.error, loading: false })
      }
    } catch (error) {
      set({ error: (error as Error).message, loading: false })
    }
  },

  setCurrentEntry: (entry: Entry | null) => {
    set({ currentEntry: entry })
  },

  clearError: () => {
    set({ error: null })
  }
}))
