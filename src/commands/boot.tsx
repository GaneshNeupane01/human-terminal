import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'
import { triggerParticles } from '../utils/effects'

export const bootCommand: Command = {
  name: 'boot',
  description: 'Play a fullscreen cinematic boot sequence',
  usage: 'boot',
  category: 'cinematic',
  execute: (_args, store) => {
    store.setFullscreenEffect('boot')
    setTimeout(() => triggerParticles(20), 3200)
  },
}
