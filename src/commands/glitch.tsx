import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'
import { triggerShake, triggerFlash } from '../utils/effects'

export const glitchCommand: Command = {
  name: 'glitch',
  description: 'Apply a glitch effect to the screen',
  usage: 'glitch',
  category: 'cinematic',
  execute: (_args, store) => {
    triggerShake(4)
    triggerFlash(200)

    store.addWidget({
      id: '',
      type: 'glitch',
      title: 'Glitch',
      props: {},
    })

    store.pushOutput(
      <span className="text-accent" style={{ animation: 'glitch 0.2s ease-in-out 6' }}>
        ⚡ GLITCH MODULE ACTIVATED
      </span>
    )

    setTimeout(() => {
      store.pushOutput(
        <span className="text-primary/60 text-xs">System stabilized.</span>
      )
    }, 1500)
  },
}
