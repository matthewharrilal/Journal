export class TagName {
  private readonly _value: string

  constructor(value: string) {
    this._value = value.trim().toLowerCase()
    this.validate()
  }

  private validate(): void {
    if (!this._value || this._value.length === 0) {
      throw new Error('Tag name cannot be empty')
    }
    if (this._value.length > 50) {
      throw new Error('Tag name cannot exceed 50 characters')
    }
    if (!/^[a-zA-Z0-9\s\-_]+$/.test(this._value)) {
      throw new Error('Tag name can only contain letters, numbers, spaces, hyphens, and underscores')
    }
  }

  get value(): string {
    return this._value
  }

  equals(other: TagName): boolean {
    return this._value === other._value
  }

  toString(): string {
    return this._value
  }
}
