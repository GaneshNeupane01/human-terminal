import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'

export const timerCommand: Command = {
  name: 'timer',
  description: 'Set a countdown timer',
  usage: 'timer <duration> (e.g. 25m, 5s, 1h)',
  category: 'utility',
  execute: (args, store) => {
    const duration = args[0] || '25m'

    const match = duration.match(/^(\d+)([smh])$/)
    if (!match) {
      store.pushOutput(
        <span className="text-warning">Invalid duration. Use format like <span className="text-primary">25m</span>, <span className="text-primary">5s</span>, <span className="text-primary">1h</span></span>,
        'error'
      )
      return
    }

    const [, num, unit] = match
    const ms = parseInt(num) * (unit === 's' ? 1000 : unit === 'm' ? 60000 : 3600000)

    store.addWidget({
      id: '',
      type: 'timer',
      title: `Timer ${duration}`,
      props: { duration: ms, label: duration },
    })

    store.pushOutput(
      <span className="text-accent">⏱️ Timer set for <span className="text-primary font-bold">{duration}</span></span>
    )
  },
}
