import Database from 'better-sqlite3'
import { app } from 'electron'
import { join } from 'path'
import fs from 'fs'
import log from 'electron-log'

export class DatabaseManager {
  private db: Database.Database | null = null
  private dbPath: string

  constructor() {
    const userDataPath = app.getPath('userData')
    this.dbPath = join(userDataPath, 'journal.db')
    log.info('Database path:', this.dbPath)
  }

  initialize(): Database.Database {
    if (this.db) return this.db

    // Create database directory if it doesn't exist
    const dbDir = join(this.dbPath, '..')
    if (!fs.existsSync(dbDir)) {
      fs.mkdirSync(dbDir, { recursive: true })
    }

    // Open database with optimal settings
    this.db = new Database(this.dbPath)
    
    // Enable WAL mode for better concurrency and performance
    this.db.pragma('journal_mode = WAL')
    this.db.pragma('synchronous = NORMAL')
    this.db.pragma('cache_size = -64000') // 64MB cache
    this.db.pragma('foreign_keys = ON')
    this.db.pragma('temp_store = MEMORY')
    
    // Run migrations
    this.runMigrations()
    
    // Optimize database
    this.db.pragma('optimize')
    
    log.info('Database initialized successfully')
    return this.db
  }

  private runMigrations(): void {
    if (!this.db) throw new Error('Database not initialized')

    const currentVersion = this.db.pragma('user_version', { simple: true }) as number
    log.info('Current schema version:', currentVersion)

    const migrations = [
      this.getMigrationContent('001_initial_schema.sql'),
      this.getMigrationContent('002_add_fts5.sql')
    ]

    for (let i = currentVersion; i < migrations.length; i++) {
      log.info(`Running migration ${i + 1}...`)
      try {
        this.db.exec(migrations[i])
        log.info(`Migration ${i + 1} completed`)
      } catch (error) {
        log.error(`Migration ${i + 1} failed:`, error)
        throw error
      }
    }
  }

  private getMigrationContent(filename: string): string {
    const migrationPath = join(process.cwd(), 'src/infrastructure/database/migrations', filename)
    return fs.readFileSync(migrationPath, 'utf-8')
  }

  getDb(): Database.Database {
    if (!this.db) {
      throw new Error('Database not initialized. Call initialize() first.')
    }
    return this.db
  }

  close(): void {
    if (this.db) {
      this.db.close()
      this.db = null
      log.info('Database connection closed')
    }
  }

  backup(backupPath: string): void {
    if (!this.db) throw new Error('Database not initialized')
    
    log.info('Creating backup:', backupPath)
    this.db.backup(backupPath)
      .then(() => log.info('Backup completed'))
      .catch((error) => log.error('Backup failed:', error))
  }
}

// Singleton instance
export const dbManager = new DatabaseManager()
