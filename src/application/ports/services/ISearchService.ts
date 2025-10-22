export interface SearchResultDTO {
  id: number
  syncId: string
  title: string
  snippet: string
  rank: number
  createdAt: Date
}

export interface ISearchService {
  search(query: string, limit?: number): Promise<SearchResultDTO[]>
  rebuildIndex(): Promise<void>
}
