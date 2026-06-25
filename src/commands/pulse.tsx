import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'

export const pulseCommand: Command = {
  name: 'pulse',
  description: 'Create a pulsing visual effect',
  usage: 'pulse',
  category: 'cinematic',
  execute: (_args, store) => {
    store.pushOutput(
      <div className="flex items-center gap-2">
        <span className="text-2xl" style={{ animation: 'pulse-glow 1s ease-in-out infinite' }}>💜</span>
        <span className="text-accent animate-pulse">PULSE</span>
      </div>
    )
  },
}
