import { IEntryRepository } from '@application/ports/repositories/IEntryRepository'

export class DeleteEntryUseCase {
  constructor(private entryRepository: IEntryRepository) {}

  async execute(id: number): Promise<void> {
    const entry = await this.entryRepository.findById(id)
    
    if (!entry) {
      throw new Error(`Entry with id ${id} not found`)
    }

    await this.entryRepository.delete(id)
  }
}
