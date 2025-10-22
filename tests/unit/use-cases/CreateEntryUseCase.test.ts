import { describe, it, expect, beforeEach } from 'vitest'
import { CreateEntryUseCase } from '@application/use-cases/entry/CreateEntryUseCase'
import { IEntryRepository } from '@application/ports/repositories/IEntryRepository'
import { JournalEntry } from '@domain/entities/JournalEntry'

// Mock repository
class MockEntryRepository implements IEntryRepository {
  private entries: JournalEntry[] = []

  async findById(id: number): Promise<JournalEntry | null> {
    return this.entries.find(e => e.id === id) || null
  }

  async findBySyncId(syncId: string): Promise<JournalEntry | null> {
    return this.entries.find(e => e.syncId === syncId) || null
  }

  async findAll(): Promise<JournalEntry[]> {
    return [...this.entries]
  }

  async save(entry: JournalEntry): Promise<JournalEntry> {
    const newEntry = new JournalEntry({
      ...entry.toJSON(),
      id: this.entries.length + 1
    })
    this.entries.push(newEntry)
    return newEntry
  }

  async delete(id: number): Promise<void> {
    this.entries = this.entries.filter(e => e.id !== id)
  }

  async count(): Promise<number> {
    return this.entries.length
  }
}

describe('CreateEntryUseCase', () => {
  let useCase: CreateEntryUseCase
  let mockRepository: MockEntryRepository

  beforeEach(() => {
    mockRepository = new MockEntryRepository()
    useCase = new CreateEntryUseCase(mockRepository)
  })

  it('should create a new entry with title and content', async () => {
    const dto = {
      title: 'My First Entry',
      content: 'This is my first journal entry.'
    }

    const result = await useCase.execute(dto)

    expect(result.title).toBe('My First Entry')
    expect(result.content).toBe('This is my first journal entry.')
    expect(result.wordCount).toBeGreaterThan(0)
  })

  it('should create entry with default title when not provided', async () => {
    const dto = {
      content: 'Content without title'
    }

    const result = await useCase.execute(dto)

    expect(result.title).toBe('Untitled Entry')
    expect(result.content).toBe('Content without title')
  })

  it('should create entry with empty content when not provided', async () => {
    const dto = {
      title: 'Empty Entry'
    }

    const result = await useCase.execute(dto)

    expect(result.title).toBe('Empty Entry')
    expect(result.content).toBe('')
  })

  it('should create entry with mood and weather', async () => {
    const dto = {
      title: 'Mood Entry',
      content: 'Feeling good today',
      mood: 'happy',
      weather: 'sunny'
    }

    const result = await useCase.execute(dto)

    expect(result.mood).toBe('happy')
    expect(result.weather).toBe('sunny')
  })
})
