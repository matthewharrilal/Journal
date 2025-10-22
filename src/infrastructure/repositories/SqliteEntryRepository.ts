import Database from 'better-sqlite3'
import { IEntryRepository, FindAllOptions } from '@application/ports/repositories/IEntryRepository'
import { JournalEntry, JournalEntryProps } from '@domain/entities/JournalEntry'

export class SqliteEntryRepository implements IEntryRepository {
  constructor(private db: Database.Database) {}

  async findById(id: number): Promise<JournalEntry | null> {
    const stmt = this.db.prepare(`
      SELECT * FROM entries 
      WHERE id = ? AND is_deleted = 0
    `)
    const row = stmt.get(id) as any
    return row ? this.mapToDomain(row) : null
  }

  async findBySyncId(syncId: string): Promise<JournalEntry | null> {
    const stmt = this.db.prepare(`
      SELECT * FROM entries 
      WHERE sync_id = ? AND is_deleted = 0
    `)
    const row = stmt.get(syncId) as any
    return row ? this.mapToDomain(row) : null
  }

  async findAll(options: FindAllOptions = {}): Promise<JournalEntry[]> {
    const {
      limit = 100,
      offset = 0,
      orderBy = 'createdAt',
      orderDirection = 'DESC',
      includeDeleted = false,
      favoritesOnly = false
    } = options

    let query = 'SELECT * FROM entries WHERE 1=1'
    const params: any[] = []

    if (!includeDeleted) {
      query += ' AND is_deleted = 0'
    }

    if (favoritesOnly) {
      query += ' AND is_favorite = 1'
    }

    const orderColumn = orderBy === 'createdAt' ? 'created_at' : 'updated_at'
    query += ` ORDER BY ${orderColumn} ${orderDirection}`
    query += ` LIMIT ? OFFSET ?`
    params.push(limit, offset)

    const stmt = this.db.prepare(query)
    const rows = stmt.all(...params) as any[]
    
    return rows.map(row => this.mapToDomain(row))
  }

  async save(entry: JournalEntry): Promise<JournalEntry> {
    const stmt = this.db.prepare(`
      INSERT INTO entries (
        sync_id, title, content, created_at, updated_at,
        device_id, version, mood, weather, is_favorite,
        is_deleted, word_count, char_count
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(sync_id) DO UPDATE SET
        title = excluded.title,
        content = excluded.content,
        updated_at = excluded.updated_at,
        version = excluded.version,
        mood = excluded.mood,
        weather = excluded.weather,
        is_favorite = excluded.is_favorite,
        is_deleted = excluded.is_deleted,
        word_count = excluded.word_count,
        char_count = excluded.char_count
      RETURNING *
    `)

    const result = stmt.get(
      entry.syncId,
      entry.title,
      entry.content,
      entry.createdAt.getTime(),
      entry.updatedAt.getTime(),
      entry.deviceId,
      entry.version,
      entry.mood,
      entry.weather,
      entry.isFavorite ? 1 : 0,
      entry.isDeleted ? 1 : 0,
      entry.wordCount,
      entry.charCount
    ) as any

    return this.mapToDomain(result)
  }

  async delete(id: number): Promise<void> {
    const stmt = this.db.prepare(`
      UPDATE entries 
      SET is_deleted = 1, updated_at = ?
      WHERE id = ?
    `)
    stmt.run(Date.now(), id)
  }

  async count(includeDeleted: boolean = false): Promise<number> {
    let query = 'SELECT COUNT(*) as count FROM entries'
    if (!includeDeleted) {
      query += ' WHERE is_deleted = 0'
    }
    
    const stmt = this.db.prepare(query)
    const result = stmt.get() as any
    return result.count
  }

  private mapToDomain(row: any): JournalEntry {
    const props: JournalEntryProps = {
      id: row.id,
      syncId: row.sync_id,
      title: row.title,
      content: row.content,
      createdAt: new Date(row.created_at),
      updatedAt: new Date(row.updated_at),
      deviceId: row.device_id,
      version: row.version,
      mood: row.mood,
      weather: row.weather,
      isFavorite: row.is_favorite === 1,
      isDeleted: row.is_deleted === 1,
      wordCount: row.word_count,
      charCount: row.char_count
    }
    return new JournalEntry(props)
  }
}
