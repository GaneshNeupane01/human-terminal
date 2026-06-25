import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'

export const screensaverCommand: Command = {
  name: 'screensaver',
  description: 'Toggle a terminal screensaver animation',
  usage: 'screensaver',
  category: 'fun',
  execute: (_args, store) => {
    store.addWidget({
      id: '',
      type: 'screensaver',
      title: 'Screensaver',
      props: {},
    })
    store.pushOutput(
      <span className="text-accent-secondary">🖥️ Screensaver activated. Move mouse or press any key to dismiss.</span>
    )
  },
}
