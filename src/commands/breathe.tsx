import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'

export const breatheCommand: Command = {
  name: 'breathe',
  description: 'Launch guided breathing exercise',
  usage: 'breathe',
  category: 'utility',
  execute: (_args, store) => {
    store.addWidget({
      id: '',
      type: 'breathe',
      title: 'Breathe',
      props: {},
    })
    store.pushOutput(
      <span className="text-accent-secondary">🌬️ Breathing exercise launched. Breathe in... hold... breathe out...</span>
    )
  },
}
