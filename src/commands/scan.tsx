import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'
import { playScanAnimation } from '../utils/effects'

export const scanCommand: Command = {
  name: 'scan',
  description: 'Run a visual scan line across the screen',
  usage: 'scan',
  category: 'cinematic',
  execute: (_args, store) => {
    playScanAnimation()
    store.pushOutput(
      <span className="text-accent-secondary">🔍 Scanning system...</span>
    )

    setTimeout(() => {
      store.pushOutput(
        <span className="text-success">✓ Scan complete. System status: nominal.</span>
      )
    }, 2500)
  },
}
