import React, { useEffect } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { Markdown } from '@tiptap/markdown'
import Placeholder from '@tiptap/extension-placeholder'
import CharacterCount from '@tiptap/extension-character-count'
import Typography from '@tiptap/extension-typography'
import { useEntryStore } from '@/store/useEntryStore'

interface EditorProps {
  entryId: number | null
  initialContent?: string
  onUpdate?: (content: string, wordCount: number) => void
}

export const Editor: React.FC<EditorProps> = ({ 
  entryId, 
  initialContent = '', 
  onUpdate 
}) => {
  const { updateEntry } = useEntryStore()

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3]
        }
      }),
      Markdown.configure({
        html: true,
        transformPastedText: true,
        transformCopiedText: true
      }),
      Placeholder.configure({
        placeholder: 'Start writing your journal entry...'
      }),
      CharacterCount,
      Typography
    ],
    content: initialContent,
    editorProps: {
      attributes: {
        class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-xl focus:outline-none min-h-[400px] p-4'
      }
    },
    onUpdate: ({ editor }) => {
      const content = editor.getHTML()
      const wordCount = editor.storage.characterCount.words()
      
      if (onUpdate) {
        onUpdate(content, wordCount)
      }

      // Auto-save after 2 seconds of inactivity
      if (entryId) {
        const timeoutId = setTimeout(() => {
          updateEntry(entryId, { content })
        }, 2000)

        return () => clearTimeout(timeoutId)
      }
    }
  })

  useEffect(() => {
    if (editor && initialContent !== editor.getHTML()) {
      editor.commands.setContent(initialContent)
    }
  }, [initialContent, editor])

  if (!editor) {
    return null
  }

  return (
    <div className="window-body h-full overflow-auto">
      <EditorContent editor={editor} />
      
      <div className="status-bar px-2 py-1 text-xs text-gray-600 border-t border-gray-400">
        Words: {editor.storage.characterCount.words()} | 
        Characters: {editor.storage.characterCount.characters()}
      </div>
    </div>
  )
}
