import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'

export const cameraCommand: Command = {
  name: 'camera',
  description: 'Open camera mode for selfies and effects',
  usage: 'camera',
  category: 'fun',
  execute: (_args, store) => {
    store.toggleMode('camera')
    const isCam = store.mode === 'camera'
    store.pushOutput(
      <span className={isCam ? 'text-accent' : 'text-warning'}>
        {isCam
          ? '📷 Camera mode activated. Commands: snap, mirror, bw, pixelate, freeze, filmgrain'
          : '📷 Camera mode deactivated.'}
      </span>
    )
  },
}
