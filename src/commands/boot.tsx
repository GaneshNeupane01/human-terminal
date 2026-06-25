import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'

const bootLines = [
  { text: '✦ HUMAN TERMINAL v1.0', delay: 300 },
  { text: '✦ Initializing core systems...', delay: 600 },
  { text: '✦ Loading command modules...', delay: 900 },
  { text: '✦ Establishing workspace...', delay: 1200 },
  { text: '✦ Calibrating visual engine...', delay: 1500 },
  { text: '✦ Syncing with local consciousness...', delay: 1800 },
  { text: '✓ All systems nominal.', delay: 2200 },
]

import { triggerParticles } from '../utils/effects'

export const bootCommand: Command = {
  name: 'boot',
  description: 'Play a cinematic boot sequence',
  usage: 'boot',
  category: 'cinematic',
  execute: (_args, store) => {
    store.pushOutput(
      <div className="text-accent text-sm font-bold animate-pulse">⚡ BOOT SEQUENCE INITIATED</div>
    )

    bootLines.forEach((line, i) => {
      setTimeout(() => {
        store.pushOutput(
          <div key={`boot-${i}`} className="animate-fadeIn">
            <span className={line.text.startsWith('✓') ? 'text-success' : 'text-primary/80'}>
              {line.text}
            </span>
          </div>
        )
      }, line.delay)
    })

    setTimeout(() => {
      triggerParticles(15)
    }, 2500)
  },
}
