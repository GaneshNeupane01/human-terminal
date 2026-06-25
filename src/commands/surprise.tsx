import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'
import { triggerConfetti, triggerParticles } from '../utils/effects'

const surprises = [
  () => <span className="text-accent text-2xl">🎉 SURPRISE! 🎉</span>,
  () => <div className="text-accent-secondary">✨ You found a hidden sparkle! ✨</div>,
  () => <div className="text-warning">🌈 A wild rainbow appeared! 🌈</div>,
  () => <div className="text-success">🍀 Lucky you! 🍀</div>,
  () => <div className="text-primary">🦋 *a butterfly lands on the terminal* 🦋</div>,
  () => <div className="text-accent">⭐ The terminal grants you a wish. Make it count. ⭐</div>,
]

export const surpriseCommand: Command = {
  name: 'surprise',
  description: 'Get a random surprise',
  usage: 'surprise',
  category: 'fun',
  execute: (_args, store) => {
    triggerConfetti()
    triggerParticles(20)
    const s = surprises[Math.floor(Math.random() * surprises.length)]
    store.pushOutput(
      <div className="animate-fadeIn text-center py-2">{s()}</div>
    )
  },
}
