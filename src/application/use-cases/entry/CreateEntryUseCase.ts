import { JournalEntry, JournalEntryProps } from '@domain/entities/JournalEntry'
import { IEntryRepository } from '@application/ports/repositories/IEntryRepository'

export interface CreateEntryDTO {
  title?: string
  content?: string
  mood?: string
  weather?: string
}

export class CreateEntryUseCase {
  constructor(private entryRepository: IEntryRepository) {}

  async execute(dto: CreateEntryDTO): Promise<JournalEntry> {
    const entryProps: JournalEntryProps = {
      title: dto.title || 'Untitled Entry',
      content: dto.content || '',
      mood: dto.mood,
      weather: dto.weather,
      createdAt: new Date(),
      updatedAt: new Date()
    }

    const entry = new JournalEntry(entryProps)
    const savedEntry = await this.entryRepository.save(entry)
    
    return savedEntry
  }
}
