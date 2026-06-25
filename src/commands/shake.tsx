import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'
import { triggerShake } from '../utils/effects'

export const shakeCommand: Command = {
  name: 'shake',
  description: 'Shake the terminal screen',
  usage: 'shake',
  category: 'cinematic',
  execute: (_args, store) => {
    triggerShake(5)
    store.pushOutput(
      <span style={{ animation: 'glitch 0.1s ease-in-out 4' }} className="text-warning">
        💥 BOOM!
      </span>
    )
  },
}
