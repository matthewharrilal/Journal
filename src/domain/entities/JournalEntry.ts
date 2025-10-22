import { v4 as uuidv4 } from 'uuid'

export interface JournalEntryProps {
  id?: number
  syncId?: string
  title: string
  content: string
  createdAt?: Date
  updatedAt?: Date
  deviceId?: string
  version?: number
  mood?: string | null
  weather?: string | null
  isFavorite?: boolean
  isDeleted?: boolean
  wordCount?: number
  charCount?: number
}

export class JournalEntry {
  private _id?: number
  private _syncId: string
  private _title: string
  private _content: string
  private _createdAt: Date
  private _updatedAt: Date
  private _deviceId?: string
  private _version: number
  private _mood: string | null
  private _weather: string | null
  private _isFavorite: boolean
  private _isDeleted: boolean
  private _wordCount: number
  private _charCount: number

  constructor(props: JournalEntryProps) {
    this._id = props.id
    this._syncId = props.syncId || uuidv4()
    this._title = props.title || 'Untitled Entry'
    this._content = props.content || ''
    this._createdAt = props.createdAt || new Date()
    this._updatedAt = props.updatedAt || new Date()
    this._deviceId = props.deviceId
    this._version = props.version || 1
    this._mood = props.mood || null
    this._weather = props.weather || null
    this._isFavorite = props.isFavorite || false
    this._isDeleted = props.isDeleted || false
    this._wordCount = props.wordCount || this.calculateWordCount()
    this._charCount = props.charCount || this.calculateCharCount()

    this.validate()
  }

  private validate(): void {
    if (!this._title && !this._content) {
      throw new Error('Entry must have either a title or content')
    }
  }

  // Getters
  get id(): number | undefined { return this._id }
  get syncId(): string { return this._syncId }
  get title(): string { return this._title }
  get content(): string { return this._content }
  get createdAt(): Date { return this._createdAt }
  get updatedAt(): Date { return this._updatedAt }
  get deviceId(): string | undefined { return this._deviceId }
  get version(): number { return this._version }
  get mood(): string | null { return this._mood }
  get weather(): string | null { return this._weather }
  get isFavorite(): boolean { return this._isFavorite }
  get isDeleted(): boolean { return this._isDeleted }
  get wordCount(): number { return this._wordCount }
  get charCount(): number { return this._charCount }

  // Business methods
  updateContent(title: string, content: string): void {
    this._title = title || 'Untitled Entry'
    this._content = content
    this._updatedAt = new Date()
    this._version += 1
    this._wordCount = this.calculateWordCount()
    this._charCount = this.calculateCharCount()
    this.validate()
  }

  toggleFavorite(): void {
    this._isFavorite = !this._isFavorite
    this._updatedAt = new Date()
  }

  setMood(mood: string | null): void {
    this._mood = mood
    this._updatedAt = new Date()
  }

  setWeather(weather: string | null): void {
    this._weather = weather
    this._updatedAt = new Date()
  }

  softDelete(): void {
    this._isDeleted = true
    this._updatedAt = new Date()
  }

  restore(): void {
    this._isDeleted = false
    this._updatedAt = new Date()
  }

  private calculateWordCount(): number {
    if (!this._content) return 0
    // Remove HTML tags and count words
    const text = this._content.replace(/<[^>]*>/g, ' ')
    const words = text.trim().split(/\s+/)
    return words.filter(word => word.length > 0).length
  }

  private calculateCharCount(): number {
    if (!this._content) return 0
    // Remove HTML tags and count characters
    const text = this._content.replace(/<[^>]*>/g, '')
    return text.length
  }

  // Serialization
  toJSON(): Record<string, any> {
    return {
      id: this._id,
      syncId: this._syncId,
      title: this._title,
      content: this._content,
      createdAt: this._createdAt.toISOString(),
      updatedAt: this._updatedAt.toISOString(),
      deviceId: this._deviceId,
      version: this._version,
      mood: this._mood,
      weather: this._weather,
      isFavorite: this._isFavorite,
      isDeleted: this._isDeleted,
      wordCount: this._wordCount,
      charCount: this._charCount
    }
  }

  static fromJSON(json: Record<string, any>): JournalEntry {
    return new JournalEntry({
      id: json.id,
      syncId: json.syncId,
      title: json.title,
      content: json.content,
      createdAt: new Date(json.createdAt),
      updatedAt: new Date(json.updatedAt),
      deviceId: json.deviceId,
      version: json.version,
      mood: json.mood,
      weather: json.weather,
      isFavorite: json.isFavorite,
      isDeleted: json.isDeleted,
      wordCount: json.wordCount,
      charCount: json.charCount
    })
  }
}
