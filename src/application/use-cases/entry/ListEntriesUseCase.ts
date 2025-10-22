import { IEntryRepository, FindAllOptions } from '@application/ports/repositories/IEntryRepository'

export class ListEntriesUseCase {
  constructor(private entryRepository: IEntryRepository) {}

  async execute(options?: FindAllOptions) {
    return await this.entryRepository.findAll(options)
  }
}
