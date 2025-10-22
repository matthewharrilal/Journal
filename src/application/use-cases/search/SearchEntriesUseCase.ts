import { ISearchService } from '@application/ports/services/ISearchService'

export class SearchEntriesUseCase {
  constructor(private searchService: ISearchService) {}

  async execute(query: string, limit: number = 50) {
    if (!query || query.trim().length === 0) {
      return []
    }

    const results = await this.searchService.search(query, limit)
    return results
  }
}
