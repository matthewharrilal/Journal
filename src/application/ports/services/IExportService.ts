export interface ExportOptionsDTO {
  format: 'markdown' | 'json' | 'csv'
  includeMetadata: boolean
  dateRange?: {
    start: Date
    end: Date
  }
  tags?: string[]
}

export interface IExportService {
  exportEntries(options: ExportOptionsDTO): Promise<string>
}
