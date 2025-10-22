export interface AttachmentProps {
  id?: number
  entryId: number
  filename: string
  filepath: string
  mimeType: string
  fileSize: number
  createdAt?: Date
}

export class Attachment {
  private _id?: number
  private _entryId: number
  private _filename: string
  private _filepath: string
  private _mimeType: string
  private _fileSize: number
  private _createdAt: Date

  constructor(props: AttachmentProps) {
    this._id = props.id
    this._entryId = props.entryId
    this._filename = props.filename
    this._filepath = props.filepath
    this._mimeType = props.mimeType
    this._fileSize = props.fileSize
    this._createdAt = props.createdAt || new Date()

    this.validate()
  }

  private validate(): void {
    if (!this._filename || this._filename.length === 0) {
      throw new Error('Filename cannot be empty')
    }
    if (this._fileSize < 0) {
      throw new Error('File size cannot be negative')
    }
    if (!this._mimeType || this._mimeType.length === 0) {
      throw new Error('MIME type cannot be empty')
    }
  }

  get id(): number | undefined { return this._id }
  get entryId(): number { return this._entryId }
  get filename(): string { return this._filename }
  get filepath(): string { return this._filepath }
  get mimeType(): string { return this._mimeType }
  get fileSize(): number { return this._fileSize }
  get createdAt(): Date { return this._createdAt }

  toJSON(): Record<string, any> {
    return {
      id: this._id,
      entryId: this._entryId,
      filename: this._filename,
      filepath: this._filepath,
      mimeType: this._mimeType,
      fileSize: this._fileSize,
      createdAt: this._createdAt.toISOString()
    }
  }
}
