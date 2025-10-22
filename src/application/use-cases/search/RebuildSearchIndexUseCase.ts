import { ISearchService } from '@application/ports/services/ISearchService'

export class RebuildSearchIndexUseCase {
  constructor(private searchService: ISearchService) {}

  async execute(): Promise<void> {
    await this.searchService.rebuildIndex()
  }
}
