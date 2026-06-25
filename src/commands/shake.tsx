import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'
import { triggerShake } from '../utils/effects'

export const shakeCommand: Command = {
  name: 'shake',
  description: 'Shake the entire screen',
  usage: 'shake',
  category: 'cinematic',
  execute: (_args, store) => {
    triggerShake(8)
    store.pushOutput(
      <span className="text-warning">💥 EARTHQUAKE!</span>
    )
  },
}
