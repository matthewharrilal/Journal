import { ipcMain } from 'electron'
import log from 'electron-log'
import { dbManager } from '@infrastructure/database/sqlite'
import { SqliteEntryRepository } from '@infrastructure/repositories/SqliteEntryRepository'
import { FTS5SearchService } from '@infrastructure/services/FTS5SearchService'
import { CreateEntryUseCase } from '@application/use-cases/entry/CreateEntryUseCase'
import { UpdateEntryUseCase } from '@application/use-cases/entry/UpdateEntryUseCase'
import { DeleteEntryUseCase } from '@application/use-cases/entry/DeleteEntryUseCase'
import { GetEntryUseCase } from '@application/use-cases/entry/GetEntryUseCase'
import { ListEntriesUseCase } from '@application/use-cases/entry/ListEntriesUseCase'
import { SearchEntriesUseCase } from '@application/use-cases/search/SearchEntriesUseCase'

export function registerIpcHandlers(): void {
  const db = dbManager.getDb()
  const entryRepository = new SqliteEntryRepository(db)
  const searchService = new FTS5SearchService(db)

  // Entry CRUD operations
  ipcMain.handle('entry:create', async (_, dto) => {
    try {
      log.info('Creating new entry')
      const useCase = new CreateEntryUseCase(entryRepository)
      const entry = await useCase.execute(dto)
      return { success: true, data: entry.toJSON() }
    } catch (error) {
      log.error('Failed to create entry:', error)
      return { success: false, error: (error as Error).message }
    }
  })

  ipcMain.handle('entry:update', async (_, dto) => {
    try {
      log.info('Updating entry:', dto.id)
      const useCase = new UpdateEntryUseCase(entryRepository)
      await useCase.execute(dto)
      return { success: true }
    } catch (error) {
      log.error('Failed to update entry:', error)
      return { success: false, error: (error as Error).message }
    }
  })

  ipcMain.handle('entry:get', async (_, id: number) => {
    try {
      const useCase = new GetEntryUseCase(entryRepository)
      const entry = await useCase.execute(id)
      return { success: true, data: entry?.toJSON() || null }
    } catch (error) {
      log.error('Failed to get entry:', error)
      return { success: false, error: (error as Error).message }
    }
  })

  ipcMain.handle('entry:list', async (_, options) => {
    try {
      const useCase = new ListEntriesUseCase(entryRepository)
      const entries = await useCase.execute(options)
      return { 
        success: true, 
        data: entries.map(e => e.toJSON()) 
      }
    } catch (error) {
      log.error('Failed to list entries:', error)
      return { success: false, error: (error as Error).message }
    }
  })

  ipcMain.handle('entry:delete', async (_, id: number) => {
    try {
      const useCase = new DeleteEntryUseCase(entryRepository)
      await useCase.execute(id)
      return { success: true }
    } catch (error) {
      log.error('Failed to delete entry:', error)
      return { success: false, error: (error as Error).message }
    }
  })

  ipcMain.handle('entry:count', async () => {
    try {
      const count = await entryRepository.count()
      return { success: true, data: count }
    } catch (error) {
      log.error('Failed to count entries:', error)
      return { success: false, error: (error as Error).message }
    }
  })

  // Search
  ipcMain.handle('entry:search', async (_, query: string, limit?: number) => {
    try {
      const useCase = new SearchEntriesUseCase(searchService)
      const results = await useCase.execute(query, limit)
      return { success: true, data: results }
    } catch (error) {
      log.error('Failed to search entries:', error)
      return { success: false, error: (error as Error).message }
    }
  })

  log.info('IPC handlers registered')
}
