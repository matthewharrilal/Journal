import { IBackupService } from '@application/ports/services/IBackupService'
import { dbManager } from '@infrastructure/database/sqlite'
import fs from 'fs'
import path from 'path'

export class FileBackupService implements IBackupService {
  private backupDir: string

  constructor() {
    this.backupDir = path.join(process.cwd(), 'backups')
    this.ensureBackupDirectory()
  }

  private ensureBackupDirectory(): void {
    if (!fs.existsSync(this.backupDir)) {
      fs.mkdirSync(this.backupDir, { recursive: true })
    }
  }

  async createBackup(backupPath?: string): Promise<void> {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
    const filename = backupPath || `journal-backup-${timestamp}.db`
    const fullPath = path.isAbsolute(filename) ? filename : path.join(this.backupDir, filename)

    await dbManager.backup(fullPath)
  }

  async restoreBackup(backupPath: string): Promise<void> {
    if (!fs.existsSync(backupPath)) {
      throw new Error(`Backup file not found: ${backupPath}`)
    }

    // Close current database
    dbManager.close()

    // Copy backup to current database location
    const db = dbManager.getDb()
    const currentDbPath = db.name
    fs.copyFileSync(backupPath, currentDbPath)

    // Reinitialize database
    dbManager.initialize()
  }

  async listBackups(): Promise<string[]> {
    const files = fs.readdirSync(this.backupDir)
    return files
      .filter(file => file.endsWith('.db'))
      .map(file => path.join(this.backupDir, file))
      .sort((a, b) => fs.statSync(b).mtime.getTime() - fs.statSync(a).mtime.getTime())
  }

  async deleteBackup(backupPath: string): Promise<void> {
    if (fs.existsSync(backupPath)) {
      fs.unlinkSync(backupPath)
    }
  }
}
