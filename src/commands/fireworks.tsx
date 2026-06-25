import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'
import { triggerParticles } from '../utils/effects'

export const fireworksCommand: Command = {
  name: 'fireworks',
  description: 'Display a fullscreen fireworks show',
  usage: 'fireworks',
  category: 'cinematic',
  execute: (_args, store) => {
    for (let i = 0; i < 8; i++) {
      setTimeout(() => triggerParticles(60), i * 300)
    }
    store.pushOutput(
      <span className="text-warning">🎆 Fireworks launched!</span>
    )
  },
}
