import { autoUpdater } from 'electron-updater'
import log from 'electron-log'

export function setupAutoUpdater(): void {
  // Configure logging for auto-updater
  autoUpdater.logger = log
  autoUpdater.logger.transports.file.level = 'info'

  // Check for updates on startup
  autoUpdater.checkForUpdatesAndNotify()

  // Check for updates every hour
  setInterval(() => {
    autoUpdater.checkForUpdatesAndNotify()
  }, 60 * 60 * 1000)

  // Handle update events
  autoUpdater.on('checking-for-update', () => {
    log.info('Checking for update...')
  })

  autoUpdater.on('update-available', (info) => {
    log.info('Update available:', info)
  })

  autoUpdater.on('update-not-available', (info) => {
    log.info('Update not available:', info)
  })

  autoUpdater.on('error', (err) => {
    log.error('Update error:', err)
  })

  autoUpdater.on('download-progress', (progressObj) => {
    log.info('Download progress:', progressObj)
  })

  autoUpdater.on('update-downloaded', (info) => {
    log.info('Update downloaded:', info)
    // Auto-install update
    autoUpdater.quitAndInstall()
  })
}
