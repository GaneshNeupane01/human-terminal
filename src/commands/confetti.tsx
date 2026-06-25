import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'
import { triggerConfetti } from '../utils/effects'

export const confettiCommand: Command = {
  name: 'confetti',
  description: 'Shower the full screen with confetti',
  usage: 'confetti',
  category: 'cinematic',
  execute: (_args, store) => {
    triggerConfetti()
    store.pushOutput(
      <span className="text-accent-secondary">🎉 Confetti shower!</span>
    )
  },
}
