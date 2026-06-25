import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'

export const focusCommand: Command = {
  name: 'focus',
  description: 'Enter distraction-free focus mode',
  usage: 'focus',
  category: 'utility',
  execute: (_args, store) => {
    store.toggleMode('focus')
    const isFocus = store.mode === 'focus'
    store.pushOutput(
      <span className={isFocus ? 'text-success' : 'text-warning'}>
        {isFocus ? '🔮 Focus mode activated. Type "focus" again or "clear" to exit.' : '🔮 Focus mode deactivated.'}
      </span>
    )
  },
}
