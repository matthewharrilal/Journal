import { Tag } from '@domain/entities/Tag'

export interface ITagRepository {
  findById(id: number): Promise<Tag | null>
  findByName(name: string): Promise<Tag | null>
  findAll(): Promise<Tag[]>
  save(tag: Tag): Promise<Tag>
  delete(id: number): Promise<void>
  findByEntryId(entryId: number): Promise<Tag[]>
}
