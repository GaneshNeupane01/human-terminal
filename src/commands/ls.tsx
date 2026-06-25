import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'

export const folders: Record<string, { name: string; icon: string; description: string; contents?: string[] }> = {
  weather: { name: 'weather', icon: '🌤️', description: 'Weather tools', contents: ['forecast', 'temperature'] },
  notes: { name: 'notes', icon: '📝', description: 'Your notes' },
  games: { name: 'games', icon: '🎮', description: 'Mini games', contents: ['snake', 'pong', 'typing', 'memory', '2048', 'reaction', 'rhythm'] },
  vault: { name: 'vault', icon: '🔐', description: 'Secret vault', contents: ['?'] },
  archive: { name: 'archive', icon: '📦', description: 'Archived content' },
  effects: { name: 'effects', icon: '⚡', description: 'Visual effects', contents: ['hack', 'glitch', 'neon', 'warp', 'scan', 'fireworks'] },
  cinema: { name: 'cinema', icon: '🎬', description: 'Cinematic sequences', contents: ['hack', 'boot', 'movie'] },
  toys: { name: 'toys', icon: '🧸', description: 'Playful commands', contents: ['ascii', 'emoji', 'screensaver', 'confetti', 'mirror'] },
  scenes: { name: 'scenes', icon: '🎭', description: 'Saved scenes' },
}

export const lsCommand: Command = {
  name: 'ls',
  description: 'List filesystem contents',
  usage: 'ls [path]',
  category: 'filesystem',
  execute: (args, store) => {
    const path = args[0]
    if (path) {
      const folder = folders[path.replace(/\/$/, '')]
      if (folder?.contents) {
        store.pushOutput(
          <div className="grid grid-cols-2 md:grid-cols-3 gap-1">
            {folder.contents.map(item => (
              <div key={item} className="text-primary text-xs">
                📄 {item}
              </div>
            ))}
          </div>
        )
      } else {
        store.pushOutput(
          <span className="text-warning">ls: cannot access '{path}': No such directory</span>,
          'error'
        )
      }
      return
    }

    store.pushOutput(
      <div className="grid grid-cols-2 md:grid-cols-3 gap-1">
        {Object.values(folders).map(f => (
          <div key={f.name} className="flex items-center gap-1">
            <span>{f.icon}</span>
            <span className="text-accent text-xs">{f.name}/</span>
            <span className="text-primary/40 text-[10px]">— {f.description}</span>
          </div>
        ))}
      </div>
    )
  },
}
