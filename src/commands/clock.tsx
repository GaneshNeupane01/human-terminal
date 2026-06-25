import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'

export const clockCommand: Command = {
  name: 'clock',
  description: 'Show a live clock widget',
  usage: 'clock',
  category: 'utility',
  execute: (_args, store) => {
    store.addWidget({
      id: '',
      type: 'clock',
      title: 'Clock',
      props: {},
    })
    store.pushOutput(
      <span className="text-success">🕐 Clock widget added.</span>
    )
  },
}
