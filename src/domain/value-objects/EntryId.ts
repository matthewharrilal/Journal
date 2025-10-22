export class EntryId {
  private readonly _value: number

  constructor(value: number) {
    if (!Number.isInteger(value) || value <= 0) {
      throw new Error('Entry ID must be a positive integer')
    }
    this._value = value
  }

  get value(): number {
    return this._value
  }

  equals(other: EntryId): boolean {
    return this._value === other._value
  }

  toString(): string {
    return this._value.toString()
  }
}
