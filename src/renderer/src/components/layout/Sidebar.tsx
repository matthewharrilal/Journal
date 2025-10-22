import React from 'react'
import { useEntryStore } from '@/store/useEntryStore'
import { formatDistanceToNow } from 'date-fns'

interface SidebarProps {
  onNewEntry: () => void
}

export const Sidebar: React.FC<SidebarProps> = ({ onNewEntry }) => {
  const { entries, currentEntry, setCurrentEntry } = useEntryStore()

  return (
    <aside 
      className="retro-sidebar"
      style={{
        width: '288px',
        height: '100%',
        background: 'var(--cga-black)',
        borderRight: '2px solid var(--cga-white)',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'var(--font-system)'
      }}
    >
      {/* ===== ASCII ART HEADER ===== */}
      <div 
        style={{
          padding: 'var(--space-3)',
          borderBottom: '2px solid var(--cga-cyan)',
          color: 'var(--cga-light-cyan)',
          fontFamily: 'var(--font-terminal)',
          fontSize: '10px',
          lineHeight: '1.1',
          whiteSpace: 'pre',
          background: 'var(--cga-dark-gray)'
        }}
      >
        {`╔═══════════════════════╗
║  JOURNAL NAVIGATOR   ║
╚═══════════════════════╝`}
      </div>

      {/* ===== NEW ENTRY BUTTON ===== */}
      <div style={{ padding: 'var(--space-2)' }}>
        <button
          onClick={onNewEntry}
          style={{
            width: '100%',
            height: '32px',
            background: 'var(--cga-green)',
            color: 'var(--cga-black)',
            border: '2px outset var(--cga-light-green)',
            fontFamily: 'var(--font-system)',
            fontSize: '12px',
            fontWeight: 'bold',
            cursor: 'pointer',
            textTransform: 'uppercase',
            letterSpacing: '1px'
          }}
          onMouseDown={(e) => e.currentTarget.style.borderStyle = 'inset'}
          onMouseUp={(e) => e.currentTarget.style.borderStyle = 'outset'}
        >
          [+] NEW ENTRY
        </button>
      </div>

      {/* ===== ENTRIES LIST ===== */}
      <div 
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: 'var(--space-1)',
          background: 'var(--cga-dark-gray)'
        }}
      >
        {entries.length === 0 ? (
          <div 
            style={{
              color: 'var(--cga-light-gray)',
              fontSize: '11px',
              padding: 'var(--space-2)',
              textAlign: 'center',
              fontFamily: 'var(--font-terminal)'
            }}
          >
            &gt; NO ENTRIES FOUND_
            <span className="cursor" />
          </div>
        ) : (
          entries.map((entry, index) => (
            <div
              key={entry.id}
              onClick={() => setCurrentEntry(entry)}
              style={{
                padding: 'var(--space-2)',
                marginBottom: 'var(--space-1)',
                background: entry.id === currentEntry?.id ? 'var(--cga-cyan)' : 'var(--cga-black)',
                color: entry.id === currentEntry?.id ? 'var(--cga-black)' : 'var(--cga-white)',
                border: '2px solid',
                borderColor: entry.id === currentEntry?.id ? 'var(--cga-light-cyan)' : 'var(--cga-dark-gray)',
                cursor: 'pointer',
                fontFamily: 'var(--font-system)',
                fontSize: '11px'
              }}
            >
              {/* Entry Date */}
              <div 
                style={{
                  fontSize: '10px',
                  marginBottom: '2px',
                  color: entry.id === currentEntry?.id ? 'var(--cga-dark-gray)' : 'var(--cga-light-gray)',
                  fontFamily: 'var(--font-terminal)'
                }}
              >
                [{new Date(entry.createdAt).toLocaleDateString('en-US', { 
                  year: '2-digit', 
                  month: '2-digit', 
                  day: '2-digit' 
                })}]
              </div>
              
              {/* Entry Title */}
              <div style={{ fontWeight: 'bold', textTransform: 'uppercase' }}>
                {entry.title || 'UNTITLED ENTRY'}
              </div>
              
              {/* Entry Stats */}
              <div 
                style={{
                  fontSize: '9px',
                  marginTop: '2px',
                  color: entry.id === currentEntry?.id ? 'var(--cga-dark-gray)' : 'var(--cga-light-gray)',
                  fontFamily: 'var(--font-terminal)'
                }}
              >
                {entry.wordCount} WORDS • {entry.charCount} CHARS
              </div>

              {/* Favorite indicator */}
              {entry.isFavorite && (
                <div 
                  style={{
                    fontSize: '10px',
                    color: entry.id === currentEntry?.id ? 'var(--cga-dark-gray)' : 'var(--cga-yellow)',
                    marginTop: '2px',
                    fontFamily: 'var(--font-terminal)'
                  }}
                >
                  ★ FAVORITE
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* ===== FOOTER WITH STATUS ===== */}
      <div 
        style={{
          padding: 'var(--space-2)',
          borderTop: '2px solid var(--cga-cyan)',
          background: 'var(--cga-blue)',
          color: 'var(--cga-white)',
          fontSize: '10px',
          fontFamily: 'var(--font-terminal)',
          textAlign: 'center'
        }}
      >
        &gt; {entries.length} ENTRIES LOADED
        <div className="text-blink" style={{ marginTop: '4px', color: 'var(--cga-yellow)' }}>
          ▐ READY
        </div>
      </div>
    </aside>
  )
}
