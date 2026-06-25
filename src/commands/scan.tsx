import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'

export const scanCommand: Command = {
  name: 'scan',
  description: 'Run a fullscreen scan line effect',
  usage: 'scan',
  category: 'cinematic',
  execute: (_args, store) => {
    store.setFullscreenEffect('scan')
    store.pushOutput(
      <span className="text-accent-secondary">🔍 Scanning system...</span>
    )
    setTimeout(() => {
      store.pushOutput(
        <span className="text-success">✓ Scan complete. All systems nominal.</span>
      )
    }, 3000)
  },
}
