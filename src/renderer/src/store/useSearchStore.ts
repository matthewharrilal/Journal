import { create } from 'zustand'

interface SearchResult {
  id: number
  syncId: string
  title: string
  snippet: string
  rank: number
  createdAt: Date
}

interface SearchStore {
  query: string
  results: SearchResult[]
  loading: boolean
  error: string | null
  
  // Actions
  setQuery: (query: string) => void
  search: (query: string) => Promise<void>
  clearResults: () => void
  clearError: () => void
}

export const useSearchStore = create<SearchStore>((set, get) => ({
  query: '',
  results: [],
  loading: false,
  error: null,

  setQuery: (query: string) => set({ query }),

  search: async (query: string) => {
    if (!query.trim()) {
      set({ results: [], loading: false })
      return
    }

    set({ loading: true, error: null })
    try {
      const result = await window.api.searchEntries(query, 50)
      
      if (result.success) {
        set({ results: result.data, loading: false })
      } else {
        set({ error: result.error, loading: false })
      }
    } catch (error) {
      set({ error: (error as Error).message, loading: false })
    }
  },

  clearResults: () => set({ results: [] }),
  clearError: () => set({ error: null })
}))
