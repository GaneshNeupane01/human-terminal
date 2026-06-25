import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'

export const hackCommand: Command = {
  name: 'hack',
  description: 'Trigger a cinematic hacker-style animation',
  usage: 'hack',
  aliases: ['hacker', 'code rain'],
  category: 'cinematic',
  execute: (_args, store) => {
    store.addWidget({
      id: '',
      type: 'hack',
      title: 'Hack Sequence',
      props: {},
    })
    store.pushOutput(
      <div className="text-accent animate-pulse">
        ⚡ INITIALIZING CYBERSPACE SEQUENCE...
      </div>
    )
  },
}
