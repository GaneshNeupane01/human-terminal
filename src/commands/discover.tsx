import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'

const discoveries = [
  { type: 'command', content: 'Try: <span class="text-accent">neon</span> — triggers a neon light storm' },
  { type: 'command', content: 'Try: <span class="text-accent">warp</span> — engage hyperspace' },
  { type: 'command', content: 'Try: <span class="text-accent">pulse</span> — feel the heartbeat' },
  { type: 'command', content: 'Try: <span class="text-accent">scan</span> — activate scan line' },
  { type: 'command', content: 'Try: <span class="text-accent">retro</span> — go back to 1984' },
  { type: 'command', content: 'Try: <span class="text-accent">mirror</span> — the terminal sees you' },
  { type: 'command', content: 'Try: <span class="text-accent">boot</span> — watch the system start up' },
  { type: 'secret', content: 'Some commands are hidden. Type unusual words...' },
  { type: 'secret', content: 'The vault contains secrets. Find the key.' },
  { type: 'game', content: 'Games are in the <span class="text-accent">games</span> directory. Use <span class="text-accent">cd games</span> then <span class="text-accent">ls</span>' },
  { type: 'tip', content: 'Press <span class="text-accent">↑</span> to cycle through command history' },
  { type: 'tip', content: 'Press <span class="text-accent">Tab</span> to autocomplete commands' },
  { type: 'tip', content: 'Type <span class="text-accent">help &lt;command&gt;</span> for detailed help' },
  { type: 'effect', content: 'Run <span class="text-accent">fireworks</span> for a light show' },
  { type: 'effect', content: 'Run <span class="text-accent">glitch</span> for a glitch effect' },
]

export const discoverCommand: Command = {
  name: 'discover',
  description: 'Discover something new in the terminal',
  usage: 'discover',
  category: 'utility',
  execute: (_args, store) => {
    const d = discoveries[Math.floor(Math.random() * discoveries.length)]
    const icons: Record<string, string> = { command: '⌨️', secret: '🔍', game: '🎮', tip: '💡', effect: '✨' }
    store.pushOutput(
      <div className="animate-fadeIn border border-accent/20 rounded-lg p-2">
        <div className="flex items-center gap-1 mb-1">
          <span>{icons[d.type] || '✨'}</span>
          <span className="text-accent text-xs font-bold uppercase">{d.type}</span>
        </div>
        <div className="text-sm text-primary" dangerouslySetInnerHTML={{ __html: d.content }} />
      </div>
    )
  },
}
