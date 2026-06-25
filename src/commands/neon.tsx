import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'

export const neonCommand: Command = {
  name: 'neon',
  description: 'Trigger a neon storm visual effect',
  usage: 'neon',
  category: 'cinematic',
  execute: (_args, store) => {
    store.addWidget({
      id: '',
      type: 'neon',
      title: 'Neon Storm',
      props: {},
    })
    store.pushOutput(
      <span className="text-accent">⚡ NEON STORM INCOMING</span>
    )
  },
}
