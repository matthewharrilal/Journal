import Database from 'better-sqlite3'
import { ISearchService } from '@application/ports/services/ISearchService'
import { SearchResultDTO } from '@application/ports/services/ISearchService'

export class FTS5SearchService implements ISearchService {
  constructor(private db: Database.Database) {}

  async search(query: string, limit: number = 50): Promise<SearchResultDTO[]> {
    // Sanitize query for FTS5
    const sanitizedQuery = this.sanitizeQuery(query)
    
    const stmt = this.db.prepare(`
      SELECT 
        e.id,
        e.sync_id,
        e.title,
        snippet(entries_fts, 1, '<mark>', '</mark>', '...', 30) as snippet,
        rank as rank,
        e.created_at
      FROM entries_fts
      INNER JOIN entries e ON entries_fts.rowid = e.id
      WHERE entries_fts MATCH ?
        AND e.is_deleted = 0
      ORDER BY rank
      LIMIT ?
    `)

    const rows = stmt.all(sanitizedQuery, limit) as any[]

    return rows.map(row => ({
      id: row.id,
      syncId: row.sync_id,
      title: row.title,
      snippet: row.snippet,
      rank: row.rank,
      createdAt: new Date(row.created_at)
    }))
  }

  private sanitizeQuery(query: string): string {
    // Escape FTS5 special characters but preserve useful operators
    // Allow: * (prefix search), " (phrase search), AND, OR, NOT
    let sanitized = query.trim()
    
    // If query looks like it already has FTS5 operators, use as-is
    if (/["*]|AND|OR|NOT/.test(sanitized)) {
      return sanitized
    }
    
    // Otherwise, treat as simple phrase search
    return `"${sanitized}"`
  }

  async rebuildIndex(): Promise<void> {
    this.db.exec('DELETE FROM entries_fts')
    
    const stmt = this.db.prepare(`
      INSERT INTO entries_fts(rowid, title, content, tags)
      SELECT 
        e.id,
        e.title,
        e.content,
        COALESCE(
          (SELECT GROUP_CONCAT(t.name, ' ') 
           FROM tags t
           INNER JOIN entry_tags et ON t.id = et.tag_id
           WHERE et.entry_id = e.id),
          ''
        )
      FROM entries e
      WHERE e.is_deleted = 0
    `)
    
    stmt.run()
  }
}
