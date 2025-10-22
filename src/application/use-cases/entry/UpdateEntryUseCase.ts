import { IEntryRepository } from '@application/ports/repositories/IEntryRepository'

export interface UpdateEntryDTO {
  id: number
  title?: string
  content?: string
  mood?: string
  weather?: string
  isFavorite?: boolean
}

export class UpdateEntryUseCase {
  constructor(private entryRepository: IEntryRepository) {}

  async execute(dto: UpdateEntryDTO): Promise<void> {
    const entry = await this.entryRepository.findById(dto.id)
    
    if (!entry) {
      throw new Error(`Entry with id ${dto.id} not found`)
    }

    if (dto.title !== undefined || dto.content !== undefined) {
      entry.updateContent(
        dto.title ?? entry.title,
        dto.content ?? entry.content
      )
    }

    if (dto.mood !== undefined) {
      entry.setMood(dto.mood)
    }

    if (dto.weather !== undefined) {
      entry.setWeather(dto.weather)
    }

    if (dto.isFavorite !== undefined && dto.isFavorite !== entry.isFavorite) {
      entry.toggleFavorite()
    }

    await this.entryRepository.save(entry)
  }
}
