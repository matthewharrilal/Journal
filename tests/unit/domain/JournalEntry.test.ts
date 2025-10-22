import { describe, it, expect } from 'vitest'
import { JournalEntry } from '@domain/entities/JournalEntry'

describe('JournalEntry', () => {
  it('should create a valid journal entry', () => {
    const entry = new JournalEntry({
      title: 'Test Entry',
      content: 'This is a test entry with some content.'
    })

    expect(entry.title).toBe('Test Entry')
    expect(entry.content).toContain('test entry')
    expect(entry.wordCount).toBeGreaterThan(0)
  })

  it('should calculate word count correctly', () => {
    const entry = new JournalEntry({
      title: 'Test',
      content: 'One two three four five'
    })

    expect(entry.wordCount).toBe(5)
  })

  it('should update content and timestamp', () => {
    const entry = new JournalEntry({
      title: 'Original',
      content: 'Original content'
    })

    const originalUpdatedAt = entry.updatedAt

    // Wait a bit to ensure timestamp changes
    setTimeout(() => {
      entry.updateContent('Updated Title', 'Updated content')

      expect(entry.title).toBe('Updated Title')
      expect(entry.content).toBe('Updated content')
      expect(entry.updatedAt.getTime()).toBeGreaterThan(originalUpdatedAt.getTime())
    }, 10)
  })

  it('should toggle favorite status', () => {
    const entry = new JournalEntry({
      title: 'Test',
      content: 'Content'
    })

    expect(entry.isFavorite).toBe(false)
    
    entry.toggleFavorite()
    expect(entry.isFavorite).toBe(true)
    
    entry.toggleFavorite()
    expect(entry.isFavorite).toBe(false)
  })

  it('should serialize to JSON correctly', () => {
    const entry = new JournalEntry({
      title: 'Test Entry',
      content: 'Test content'
    })

    const json = entry.toJSON()

    expect(json).toHaveProperty('id')
    expect(json).toHaveProperty('syncId')
    expect(json.title).toBe('Test Entry')
    expect(json.content).toBe('Test content')
  })
})
