import { describe, it, expect } from 'vitest'
import { Tag } from '@domain/entities/Tag'

describe('Tag', () => {
  it('should create a valid tag', () => {
    const tag = new Tag({
      name: 'work',
      color: '#3B82F6'
    })

    expect(tag.name).toBe('work')
    expect(tag.color).toBe('#3B82F6')
  })

  it('should normalize tag name to lowercase', () => {
    const tag = new Tag({
      name: 'WORK',
      color: '#3B82F6'
    })

    expect(tag.name).toBe('work')
  })

  it('should use default color when not provided', () => {
    const tag = new Tag({
      name: 'personal'
    })

    expect(tag.color).toBe('#3B82F6')
  })

  it('should validate tag name length', () => {
    expect(() => {
      new Tag({
        name: '',
        color: '#3B82F6'
      })
    }).toThrow('Tag name cannot be empty')

    expect(() => {
      new Tag({
        name: 'a'.repeat(51),
        color: '#3B82F6'
      })
    }).toThrow('Tag name cannot exceed 50 characters')
  })

  it('should validate color format', () => {
    expect(() => {
      new Tag({
        name: 'test',
        color: 'invalid-color'
      })
    }).toThrow('Invalid color format')
  })

  it('should update color', () => {
    const tag = new Tag({
      name: 'test',
      color: '#3B82F6'
    })

    tag.updateColor('#FF0000')
    expect(tag.color).toBe('#FF0000')
  })
})
