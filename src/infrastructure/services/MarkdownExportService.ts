import { IExportService, ExportOptionsDTO } from '@application/ports/services/IExportService'
import { IEntryRepository } from '@application/ports/repositories/IEntryRepository'

export class MarkdownExportService implements IExportService {
  constructor(private entryRepository: IEntryRepository) {}

  async exportEntries(options: ExportOptionsDTO): Promise<string> {
    const entries = await this.entryRepository.findAll({
      includeDeleted: false,
      orderBy: 'createdAt',
      orderDirection: 'DESC'
    })

    let markdown = '# Journal Export\n\n'
    markdown += `Generated on: ${new Date().toISOString()}\n\n`

    for (const entry of entries) {
      markdown += `## ${entry.title}\n\n`
      
      if (options.includeMetadata) {
        markdown += `**Date:** ${entry.createdAt.toISOString()}\n`
        markdown += `**Words:** ${entry.wordCount}\n`
        markdown += `**Characters:** ${entry.charCount}\n`
        if (entry.mood) markdown += `**Mood:** ${entry.mood}\n`
        if (entry.weather) markdown += `**Weather:** ${entry.weather}\n`
        markdown += '\n'
      }

      // Convert HTML content to markdown (basic conversion)
      const content = this.htmlToMarkdown(entry.content)
      markdown += content + '\n\n---\n\n'
    }

    return markdown
  }

  private htmlToMarkdown(html: string): string {
    return html
      .replace(/<h1[^>]*>(.*?)<\/h1>/gi, '# $1\n')
      .replace(/<h2[^>]*>(.*?)<\/h2>/gi, '## $1\n')
      .replace(/<h3[^>]*>(.*?)<\/h3>/gi, '### $1\n')
      .replace(/<strong[^>]*>(.*?)<\/strong>/gi, '**$1**')
      .replace(/<em[^>]*>(.*?)<\/em>/gi, '*$1*')
      .replace(/<p[^>]*>(.*?)<\/p>/gi, '$1\n\n')
      .replace(/<br[^>]*>/gi, '\n')
      .replace(/<[^>]*>/g, '')
      .replace(/\n\s*\n/g, '\n\n')
      .trim()
  }
}
