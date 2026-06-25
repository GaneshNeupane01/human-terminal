import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'

export const noteCommand: Command = {
  name: 'note',
  description: 'Create or view notes',
  usage: 'note [text]',
  aliases: ['notes'],
  category: 'utility',
  execute: (args, store) => {
    store.addWidget({
      id: '',
      type: 'note',
      title: 'Notes',
      props: { initialText: args.join(' ') },
    })
    store.pushOutput(
      <span className="text-accent-secondary">📝 Note editor opened</span>
    )
  },
}
