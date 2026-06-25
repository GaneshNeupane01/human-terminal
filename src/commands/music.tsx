import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'

const sounds = ['rain', 'forest', 'ocean', 'cafe', 'synth', 'lofi', 'white noise']

export const musicCommand: Command = {
  name: 'music',
  description: 'Play ambient sounds',
  usage: `music [${sounds.join(' | ')}]`,
  category: 'utility',
  execute: (args, store) => {
    const sound = args[0]?.toLowerCase() || 'lofi'
    if (sounds.includes(sound)) {
      store.toggleMode('music')
      store.pushOutput(
        <span className="text-accent-secondary">🎵 Now playing: <span className="text-primary font-bold">{sound}</span></span>
      )
    } else {
      store.pushOutput(
        <div>
          <span className="text-warning">Available sounds: </span>
          <span className="text-primary">{sounds.join(', ')}</span>
        </div>
      )
    }
  },
}
