import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'

export interface ElectronAPI {
  // Window controls
  minimizeWindow: () => void
  maximizeWindow: () => void
  closeWindow: () => void

  // Entry operations
  createEntry: (dto: any) => Promise<any>
  updateEntry: (dto: any) => Promise<any>
  getEntry: (id: number) => Promise<any>
  listEntries: (options?: any) => Promise<any>
  deleteEntry: (id: number) => Promise<any>
  countEntries: () => Promise<any>

  // Search
  searchEntries: (query: string, limit?: number) => Promise<any>
}

const api: ElectronAPI = {
  // Window controls
  minimizeWindow: () => ipcRenderer.send('window:minimize'),
  maximizeWindow: () => ipcRenderer.send('window:maximize'),
  closeWindow: () => ipcRenderer.send('window:close'),

  // Entry operations
  createEntry: (dto) => ipcRenderer.invoke('entry:create', dto),
  updateEntry: (dto) => ipcRenderer.invoke('entry:update', dto),
  getEntry: (id) => ipcRenderer.invoke('entry:get', id),
  listEntries: (options) => ipcRenderer.invoke('entry:list', options),
  deleteEntry: (id) => ipcRenderer.invoke('entry:delete', id),
  countEntries: () => ipcRenderer.invoke('entry:count'),

  // Search
  searchEntries: (query, limit) => ipcRenderer.invoke('entry:search', query, limit)
}

if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI
  // @ts-ignore (define in dts)
  window.api = api
}
