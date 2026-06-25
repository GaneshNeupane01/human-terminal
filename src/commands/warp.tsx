import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'

export const warpCommand: Command = {
  name: 'warp',
  description: 'Trigger a fullscreen warp speed effect',
  usage: 'warp',
  category: 'cinematic',
  execute: (_args, store) => {
    store.setFullscreenEffect('warp')
    store.pushOutput(
      <div className="text-accent animate-pulse text-center">
        <div className="text-2xl mb-1">✦</div>
        <div>WARP SPEED</div>
        <div className="text-xs text-primary/40">Engaging hyperspace...</div>
      </div>
    )
    store.pushOutput(
      <span className="text-primary/40 text-xs">Press Esc to dismiss</span>,
      'system'
    )
  },
}
