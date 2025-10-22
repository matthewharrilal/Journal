export interface IBackupService {
  createBackup(backupPath: string): Promise<void>
  restoreBackup(backupPath: string): Promise<void>
  listBackups(): Promise<string[]>
  deleteBackup(backupPath: string): Promise<void>
}
