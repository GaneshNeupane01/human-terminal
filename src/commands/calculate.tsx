import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'

export const calculateCommand: Command = {
  name: 'calculate',
  description: 'Evaluate a mathematical expression',
  usage: 'calculate <expression> (e.g. 25*47, 2+2, sqrt(144))',
  aliases: ['calc'],
  category: 'utility',
  execute: (args, store) => {
    const expr = args.join(' ')

    if (!expr) {
      store.pushOutput(
        <span className="text-warning">Usage: calculate &lt;expression&gt;</span>,
        'error'
      )
      return
    }

    try {
      const sanitized = expr.replace(/[^0-9+\-*/.()%\s^]/g, '')
      if (!sanitized) throw new Error('Invalid expression')
      const result = Function(`"use strict"; return (${sanitized})`)()
      store.pushOutput(
        <div className="flex items-center gap-2">
          <span className="text-accent-secondary text-xs">{expr}</span>
          <span className="text-primary/40">=</span>
          <span className="text-success text-lg font-bold">{result}</span>
        </div>
      )
    } catch {
      store.pushOutput(
        <span className="text-warning">Could not calculate: <span className="text-primary">{expr}</span></span>,
        'error'
      )
    }
  },
}
