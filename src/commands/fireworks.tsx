import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'
import { triggerParticles } from '../utils/effects'

export const fireworksCommand: Command = {
  name: 'fireworks',
  description: 'Display a fireworks show',
  usage: 'fireworks',
  category: 'cinematic',
  execute: (_args, store) => {
    for (let i = 0; i < 5; i++) {
      setTimeout(() => triggerParticles(50), i * 400)
    }
    store.pushOutput(
      <span className="text-warning">🎆 Fireworks launched!</span>
    )
  },
}
