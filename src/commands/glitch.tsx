import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'
import { triggerShake } from '../utils/effects'

export const glitchCommand: Command = {
  name: 'glitch',
  description: 'Apply a fullscreen glitch effect',
  usage: 'glitch',
  category: 'cinematic',
  execute: (_args, store) => {
    triggerShake(6)
    store.setFullscreenEffect('glitch')
    store.pushOutput(
      <span className="text-accent" style={{ animation: 'glitch 0.15s ease-in-out 8' }}>
        ⚡ GLITCH MODULE ACTIVATED
      </span>
    )
    store.pushOutput(
      <span className="text-primary/40 text-xs">Press Esc to dismiss</span>,
      'system'
    )
    setTimeout(() => {
      store.pushOutput(
        <span className="text-primary/60 text-xs">System stabilized.</span>
      )
    }, 3500)
  },
}
