import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'

export const neonCommand: Command = {
  name: 'neon',
  description: 'Trigger a fullscreen neon storm',
  usage: 'neon',
  category: 'cinematic',
  execute: (_args, store) => {
    store.setFullscreenEffect('neon')
    store.pushOutput(
      <span className="text-accent">⚡ NEON STORM ENGAGED</span>
    )
    store.pushOutput(
      <span className="text-primary/40 text-xs">Press Esc to dismiss</span>,
      'system'
    )
  },
}
