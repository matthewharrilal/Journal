import React from 'react'
import { Editor } from './Editor'
import { useEntryStore } from '@/store/useEntryStore'

export const EditorContainer: React.FC = () => {
  const { currentEntry, updateEntry } = useEntryStore()

  if (!currentEntry) {
    return (
      <div 
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'var(--cga-black)',
          color: 'var(--phosphor-green)',
          fontFamily: 'var(--font-terminal)',
          fontSize: '14px',
          lineHeight: 1.3
        }}
      >
        <div style={{ textAlign: 'center', maxWidth: '400px' }}>
          {/* ASCII Art Welcome */}
          <div 
            style={{
              fontFamily: 'var(--font-terminal)',
              fontSize: '10px',
              lineHeight: 1.1,
              whiteSpace: 'pre',
              color: 'var(--cga-light-cyan)',
              marginBottom: 'var(--space-6)'
            }}
          >
            {`╔══════════════════════════════════╗
║        RETRO JOURNAL v1.0        ║
║     ═══════════════════════      ║
║                                ║
║    YOUR PERSONAL TERMINAL      ║
║   WRITING SPACE ON THE NET     ║
║                                ║
╚══════════════════════════════════╝`}
          </div>
          
          <h2 
            style={{
              fontSize: '20px',
              fontWeight: 'bold',
              color: 'var(--cga-light-cyan)',
              marginBottom: 'var(--space-3)',
              textTransform: 'uppercase',
              letterSpacing: '2px',
              fontFamily: 'var(--font-heading)'
            }}
          >
            INITIALIZE NEW ENTRY
          </h2>
          
          <p 
            style={{
              fontSize: '12px',
              color: 'var(--cga-light-gray)',
              marginBottom: 'var(--space-6)',
              fontFamily: 'var(--font-terminal)'
            }}
          >
            &gt; Select entry from Navigator<br />
            &gt; Or create new entry to begin
          </p>
          
          <div 
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 'var(--space-2)',
              padding: 'var(--space-2) var(--space-4)',
              background: 'var(--cga-dark-gray)',
              border: '2px solid var(--cga-green)',
              fontFamily: 'var(--font-terminal)',
              fontSize: '10px'
            }}
          >
            <div className="blink" style={{ color: 'var(--cga-green)' }}>●</div>
            <span style={{ color: 'var(--cga-white)' }}>SYSTEM READY</span>
          </div>
        </div>
      </div>
    )
  }

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateEntry(currentEntry.id, { title: e.target.value })
  }

  const handleToggleFavorite = () => {
    updateEntry(currentEntry.id, { isFavorite: !currentEntry.isFavorite })
  }

  return (
    <div 
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--cga-black)',
        border: '2px inset var(--cga-dark-gray)'
      }}
    >
      {/* ===== TERMINAL HEADER ===== */}
      <div 
        style={{
          background: 'var(--cga-dark-gray)',
          padding: 'var(--space-1)',
          borderBottom: '2px solid var(--cga-cyan)',
          fontFamily: 'var(--font-terminal)',
          fontSize: '11px',
          color: 'var(--cga-white)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}
      >
        <span>&gt; TERMINAL MODE ACTIVE</span>
        <span className="blink" style={{ color: 'var(--cga-green)' }}>█</span>
      </div>

      {/* ===== ENTRY HEADER PANEL ===== */}
      <div 
        style={{
          padding: 'var(--space-4)',
          borderBottom: '2px solid var(--cga-dark-gray)',
          background: 'var(--cga-dark-gray)',
          display: 'flex',
          alignItems: 'flex-start',
          gap: 'var(--space-4)'
        }}
      >
        {/* Title Input */}
        <input
          type="text"
          value={currentEntry.title}
          onChange={handleTitleChange}
          placeholder="UNTITLED_ENTRY.TXT"
          style={{
            flex: 1,
            fontSize: '16px',
            fontWeight: 'bold',
            color: 'var(--cga-white)',
            background: 'transparent',
            border: 'none',
            borderBottom: '2px solid transparent',
            outline: 'none',
            fontFamily: 'var(--font-system)',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            padding: 'var(--space-1)'
          }}
          onFocus={(e) => e.target.style.borderBottomColor = 'var(--cga-cyan)'}
          onBlur={(e) => e.target.style.borderBottomColor = 'transparent'}
        />
        
        {/* Favorite Button */}
        <button
          onClick={handleToggleFavorite}
          style={{
            width: '32px',
            height: '32px',
            border: '2px outset var(--cga-light-gray)',
            background: currentEntry.isFavorite ? 'var(--cga-yellow)' : 'var(--cga-light-gray)',
            color: currentEntry.isFavorite ? 'var(--cga-black)' : 'var(--cga-black)',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'var(--font-system)'
          }}
          onMouseDown={(e) => e.currentTarget.style.borderStyle = 'inset'}
          onMouseUp={(e) => e.currentTarget.style.borderStyle = 'outset'}
          title={currentEntry.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          {currentEntry.isFavorite ? '★' : '☆'}
        </button>
      </div>
      
      {/* ===== ENTRY METADATA BAR ===== */}
      <div 
        style={{
          padding: 'var(--space-2) var(--space-4)',
          background: 'var(--cga-blue)',
          borderBottom: '2px solid var(--cga-dark-gray)',
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-4)',
          fontSize: '10px',
          fontFamily: 'var(--font-terminal)',
          color: 'var(--cga-white)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}>
          <span style={{ color: 'var(--cga-light-cyan)' }}>ID:</span>
          <span>{currentEntry.id}</span>
        </div>
        
        <span>•</span>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}>
          <span style={{ color: 'var(--cga-light-green)' }}>DATE:</span>
          <span>{new Date(currentEntry.createdAt).toLocaleDateString()}</span>
        </div>
        
        <span>•</span>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}>
          <span style={{ color: 'var(--cga-yellow)' }}>WORDS:</span>
          <span>{currentEntry.wordCount}</span>
        </div>
        
        <span>•</span>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}>
          <span style={{ color: 'var(--cga-light-magenta)' }}>CHARS:</span>
          <span>{currentEntry.charCount}</span>
        </div>
      </div>

      {/* ===== EDITOR AREA ===== */}
      <div 
        style={{
          flex: 1,
          overflow: 'auto',
          position: 'relative',
          background: 'var(--cga-black)'
        }}
      >
        {/* CRT Effect Overlay */}
        <div 
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            pointerEvents: 'none',
            background: 'repeating-linear-gradient(0deg, rgba(51,255,51,0.05), rgba(51,255,51,0.05) 2px, transparent 2px, transparent 4px)',
            zIndex: 1
          }}
        />

        {/* Editor Content */}
        <div style={{ position: 'relative', zIndex: 2 }}>
          <Editor
            entryId={currentEntry.id}
            initialContent={currentEntry.content}
          />
        </div>

        {/* Line Numbers */}
        <div 
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: '40px',
            background: 'var(--cga-dark-gray)',
            borderRight: '2px solid var(--cga-cyan)',
            fontFamily: 'var(--font-terminal)',
            fontSize: '12px',
            color: 'var(--cga-light-gray)',
            padding: '16px 4px',
            textAlign: 'right',
            lineHeight: '1.3',
            userSelect: 'none',
            zIndex: 3
          }}
        >
          {Array.from({ length: 50 }, (_, i) => (
            <div key={i}>{String(i + 1).padStart(3, '0')}</div>
          ))}
        </div>
      </div>

      {/* ===== BOTTOM STATUS BAR ===== */}
      <div 
        style={{
          padding: 'var(--space-1) var(--space-4)',
          borderTop: '2px solid var(--cga-dark-gray)',
          background: 'var(--cga-dark-gray)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '10px',
          fontFamily: 'var(--font-terminal)',
          color: 'var(--cga-light-gray)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}>
            <div className="blink" style={{ color: 'var(--cga-green)' }}>●</div>
            <span>AUTO-SAVED</span>
          </div>
          <span>•</span>
          <span>LAST EDIT: {new Date(currentEntry.updatedAt).toLocaleTimeString()}</span>
        </div>
        
        <div style={{ color: 'var(--cga-yellow)' }}>
          &gt; SYSTEM OPERATIONAL
        </div>
      </div>
    </div>
  )
}
