import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'
import { asciiArt } from '../utils/typography'

export const asciiCommand: Command = {
  name: 'ascii',
  description: 'Display ASCII art',
  usage: 'ascii',
  category: 'fun',
  execute: (_args, store) => {
    store.pushOutput(
      <pre className="text-accent-secondary text-xs leading-relaxed animate-fadeIn">
        {asciiArt()}
      </pre>
    )
  },
}
