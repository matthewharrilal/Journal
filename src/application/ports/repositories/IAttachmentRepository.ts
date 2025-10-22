import { Attachment } from '@domain/entities/Attachment'

export interface IAttachmentRepository {
  findById(id: number): Promise<Attachment | null>
  findByEntryId(entryId: number): Promise<Attachment[]>
  save(attachment: Attachment): Promise<Attachment>
  delete(id: number): Promise<void>
}
