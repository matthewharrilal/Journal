export interface TagProps {
  id?: number
  name: string
  color?: string
  createdAt?: Date
}

export class Tag {
  private _id?: number
  private _name: string
  private _color: string
  private _createdAt: Date

  constructor(props: TagProps) {
    this._id = props.id
    this._name = props.name.trim().toLowerCase()
    this._color = props.color || '#3B82F6'
    this._createdAt = props.createdAt || new Date()

    this.validate()
  }

  private validate(): void {
    if (!this._name || this._name.length === 0) {
      throw new Error('Tag name cannot be empty')
    }
    if (this._name.length > 50) {
      throw new Error('Tag name cannot exceed 50 characters')
    }
    if (!/^#[0-9A-F]{6}$/i.test(this._color)) {
      throw new Error('Invalid color format. Must be hex color (e.g., #3B82F6)')
    }
  }

  get id(): number | undefined { return this._id }
  get name(): string { return this._name }
  get color(): string { return this._color }
  get createdAt(): Date { return this._createdAt }

  updateColor(color: string): void {
    this._color = color
    this.validate()
  }

  toJSON(): Record<string, any> {
    return {
      id: this._id,
      name: this._name,
      color: this._color,
      createdAt: this._createdAt.toISOString()
    }
  }
}
