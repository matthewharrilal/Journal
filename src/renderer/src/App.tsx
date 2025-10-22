import { useEffect, useState } from 'react'
import { TitleBar } from '@/components/layout/TitleBar'
import { Sidebar } from '@/components/layout/Sidebar'
import { EditorContainer } from '@/components/editor/EditorContainer'
import { useEntryStore } from '@/store/useEntryStore'
import AdvancedAmbientManager from './components/ambient/AdvancedAmbientManager'
import './globals.css'
import './styles/ambient-animations.css'

function App() {
  const { loadEntries, createEntry } = useEntryStore()
  const [isBooting, setIsBooting] = useState(true)

  useEffect(() => {
    loadEntries()
    
    // Boot sequence delay
    const timer = setTimeout(() => setIsBooting(false), 2000)
    return () => clearTimeout(timer)
  }, [loadEntries])

  const handleNewEntry = async () => {
    await createEntry('Untitled Entry', '')
  }

  if (isBooting) {
    return <BootSequence />
  }

  return (
    <div 
      style={{ 
        height: '100vh', 
        display: 'flex', 
        flexDirection: 'column',
        background: 'var(--cga-black)',
        overflow: 'hidden'
      }}
    >
      {/* Main App */}
      <TitleBar />
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        <Sidebar onNewEntry={handleNewEntry} />
        <EditorContainer />
      </div>
      
      {/* Status Bar */}
      <StatusBar />
      
      {/* Advanced Ambient Animation Layer */}
      <AdvancedAmbientManager 
        isActive={!isBooting}
        entryCount={0} // TODO: Get actual entry count
        currentText="" // TODO: Get current editor text
        viewportWidth={window.innerWidth}
        viewportHeight={window.innerHeight}
      />
    </div>
  )
}

const BootSequence: React.FC = () => {
  const [bootStep, setBootStep] = useState(0)
  
  const bootSteps = [
    'INITIALIZING RETRO JOURNAL v1.0...',
    'LOADING SYSTEM FILES...',
    'MOUNTING JOURNAL DATABASE...',
    'INITIALIZING TERMINAL MODE...',
    'READY.'
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setBootStep(prev => Math.min(prev + 1, bootSteps.length - 1))
    }, 400)

    return () => clearInterval(interval)
  }, [])

  return (
    <div 
      style={{
        width: '100%',
        height: '100%',
        background: 'var(--cga-black)',
        color: 'var(--phosphor-green)',
        fontFamily: 'var(--font-terminal)',
        fontSize: '14px',
        padding: '20px',
        lineHeight: 1.3,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center'
      }}
    >
      {/* ASCII Art Logo */}
      <div 
        style={{
          fontFamily: 'var(--font-terminal)',
          fontSize: '12px',
          lineHeight: 1.1,
          whiteSpace: 'pre',
          color: 'var(--cga-light-cyan)',
          marginBottom: 'var(--space-8)',
          textAlign: 'center'
        }}
      >
        {`╔══════════════════════════════════════╗
║        RETRO JOURNAL v1.0        ║
║     ═══════════════════════      ║
║                                ║
║    AUTHENTIC RETRO COMPUTING   ║
║   YOUR PERSONAL TERMINAL       ║
║                                ║
╚══════════════════════════════════════╝`}
      </div>

      {/* Boot Messages */}
      <div style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
        {bootSteps.slice(0, bootStep + 1).map((step, index) => (
          <div 
            key={index}
            className="boot-sequence"
            style={{ 
              marginBottom: 'var(--space-1)',
              color: index === bootSteps.length - 1 ? 'var(--cga-light-green)' : 'var(--phosphor-green)'
            }}
          >
            &gt; {step}
          </div>
        ))}
      </div>
      
      {/* Blinking Cursor */}
      <div className="blink" style={{ fontSize: '16px', color: 'var(--cga-green)' }}>
        █
      </div>
    </div>
  )
}

const StatusBar: React.FC = () => {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div 
      style={{
        height: '24px',
        background: 'var(--cga-light-gray)',
        borderTop: '2px solid var(--cga-white)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 8px',
        fontFamily: 'var(--font-system)',
        fontSize: '11px',
        color: 'var(--cga-black)'
      }}
    >
      <span>&gt; READY</span>
      <span className="blink" style={{ color: 'var(--cga-green)' }}>▐</span>
      <span>{time.toLocaleTimeString()}</span>
    </div>
  )
}

export default App
