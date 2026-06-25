import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'

export const hackCommand: Command = {
  name: 'hack',
  description: 'Trigger a cinematic hacker-style code rain',
  usage: 'hack',
  aliases: ['hacker', 'code rain'],
  category: 'cinematic',
  execute: (_args, store) => {
    store.setFullscreenEffect('hack')
    store.pushOutput(
      <span className="text-accent animate-pulse">⚡ Code rain descending...</span>
    )
    store.pushOutput(
      <span className="text-primary/40 text-xs">Press Esc to dismiss</span>,
      'system'
    )
  },
}
