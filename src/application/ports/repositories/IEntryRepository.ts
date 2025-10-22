import { JournalEntry } from '@domain/entities/JournalEntry'

export interface IEntryRepository {
  findById(id: number): Promise<JournalEntry | null>
  findBySyncId(syncId: string): Promise<JournalEntry | null>
  findAll(options?: FindAllOptions): Promise<JournalEntry[]>
  save(entry: JournalEntry): Promise<JournalEntry>
  delete(id: number): Promise<void>
  count(includeDeleted?: boolean): Promise<number>
}

export interface FindAllOptions {
  limit?: number
  offset?: number
  orderBy?: 'createdAt' | 'updatedAt'
  orderDirection?: 'ASC' | 'DESC'
  includeDeleted?: boolean
  favoritesOnly?: boolean
}
