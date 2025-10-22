import { IEntryRepository } from '@application/ports/repositories/IEntryRepository'

export class GetEntryUseCase {
  constructor(private entryRepository: IEntryRepository) {}

  async execute(id: number) {
    return await this.entryRepository.findById(id)
  }
}
