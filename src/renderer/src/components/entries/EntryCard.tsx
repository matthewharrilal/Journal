import React from 'react'

interface EntryCardProps {
  entry: {
    id: number
    title: string
    createdAt: string
    wordCount: number
    isFavorite: boolean
  }
  isActive: boolean
  onClick: () => void
}

export const EntryCard: React.FC<EntryCardProps> = ({ entry, isActive, onClick }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  return (
    <div
      onClick={onClick}
      className={`p-3 rounded cursor-pointer transition-colors ${
        isActive 
          ? 'bg-blue-100 border border-blue-300' 
          : 'hover:bg-gray-100 border border-transparent'
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-medium text-gray-900 truncate">
            {entry.title}
          </h4>
          <p className="text-xs text-gray-500 mt-1">
            {formatDate(entry.createdAt)} • {entry.wordCount} words
          </p>
        </div>
        {entry.isFavorite && (
          <span className="text-yellow-500 text-sm ml-2">★</span>
        )}
      </div>
    </div>
  )
}
