import { ElectronAPI as ElectronAPIType } from './index'

declare global {
  interface Window {
    electron: import('@electron-toolkit/preload').ElectronAPI
    api: ElectronAPIType
  }
}
