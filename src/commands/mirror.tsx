import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'

export const mirrorCommand: Command = {
  name: 'mirror',
  description: 'Display a mirror (terminal reflects you)',
  usage: 'mirror',
  category: 'fun',
  execute: (_args, store) => {
    const now = new Date()
    store.pushOutput(
      <div className="border border-primary/20 rounded-lg p-3 text-center animate-fadeIn">
        <div className="text-4xl mb-2">🪞</div>
        <div className="text-primary text-sm">Hello, human.</div>
        <div className="text-primary/40 text-xs">Time: {now.toLocaleTimeString()}</div>
        <div className="text-primary/40 text-xs">Date: {now.toLocaleDateString()}</div>
        <div className="text-accent text-xs mt-1">"The terminal sees you."</div>
      </div>
    )
  },
}
