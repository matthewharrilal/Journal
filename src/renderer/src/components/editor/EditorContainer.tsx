import React from 'react'
import { Editor } from './Editor'
import { useEntryStore } from '@/store/useEntryStore'
import AdvancedAmbientManager from '@/components/ambient/AdvancedAmbientManager'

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
        border: '2px inset var(--cga-dark-gray)',
        margin: 0, // Remove any default margins
        padding: 0 // Remove any default padding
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
        className="editor-header"
        style={{
          borderBottom: '3px solid #3A2817',
          background: 'linear-gradient(180deg, #7A6850 0%, #5C4033 100%)', // RuneScape-style gradient
          position: 'relative',
          height: '120px', // TALLER for more creature space
          overflow: 'hidden',
          zIndex: 1,
          boxShadow: 'inset 0 2px 0 #9A8870, 0 3px 5px rgba(0,0,0,0.3)'
        }}
      >
        {/* Header Content Wrapper */}
        <div 
          className="editor-header-content"
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'flex-start',
            gap: 'var(--space-4)',
            position: 'relative',
            zIndex: 2,
            pointerEvents: 'auto'
          }}
        >
          {/* Text content removed - only creatures now */}
        </div>

        {/* Header Ambient Animation Container */}
        <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
          <AdvancedAmbientManager 
            isActive={true}
            entryCount={1}
            currentText={currentEntry.content}
            viewportWidth={window.innerWidth - 288} // Subtract sidebar width
            viewportHeight={120} // Only banner height
          />
        </div>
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
          background: 'var(--cga-black)' // Black text editor area
        }}
      >
        {/* CRT Effect Overlay Removed - Plain white background */}

        {/* Editor Content */}
        <div style={{ 
          position: 'relative', 
          zIndex: 2,
          padding: '12px 4px' // Very minimal padding to maximize editor width
        }}>
          <Editor
            entryId={currentEntry.id}
            initialContent={currentEntry.content}
          />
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
