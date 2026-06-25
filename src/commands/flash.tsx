import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'
import { triggerFlash } from '../utils/effects'

export const flashCommand: Command = {
  name: 'flash',
  description: 'Flash the entire screen white',
  usage: 'flash',
  category: 'cinematic',
  execute: (_args, store) => {
    triggerFlash(500)
    store.pushOutput(
      <span className="text-warning">💫 Flashbang!</span>
    )
  },
}
