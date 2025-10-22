export class Content {
  private readonly _value: string

  constructor(value: string) {
    this._value = value || ''
    this.validate()
  }

  private validate(): void {
    if (this._value.length > 1000000) { // 1MB limit
      throw new Error('Content cannot exceed 1MB')
    }
  }

  get value(): string {
    return this._value
  }

  get wordCount(): number {
    if (!this._value) return 0
    const text = this._value.replace(/<[^>]*>/g, ' ')
    const words = text.trim().split(/\s+/)
    return words.filter(word => word.length > 0).length
  }

  get charCount(): number {
    if (!this._value) return 0
    const text = this._value.replace(/<[^>]*>/g, '')
    return text.length
  }

  isEmpty(): boolean {
    return this._value.trim().length === 0
  }

  equals(other: Content): boolean {
    return this._value === other._value
  }

  toString(): string {
    return this._value
  }
}
