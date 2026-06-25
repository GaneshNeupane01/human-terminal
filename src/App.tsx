import { useEffect } from 'react'
import { Terminal } from './components/Terminal'
import { initCommands } from './commands/registry'

export default function App() {
  useEffect(() => {
    initCommands()
  }, [])

  return (
    <div className="h-full w-full flex flex-col bg-bg text-primary font-mono">
      <div id="effect-layer" className="fixed inset-0 pointer-events-none z-50" />
      <Terminal />
    </div>
  )
}
