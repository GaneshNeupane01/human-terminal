import { Command } from './registry'
import { getAllCommands } from './commands-core'
import type { TerminalStore } from '../store/terminalStore'

export interface FolderInfo {
  name: string
  icon: string
  description: string
  contents?: string[]
}

// Base folders (not derived from command categories)
const baseFolders: Record<string, FolderInfo> = {
  weather: { name: 'weather', icon: '🌤️', description: 'Weather tools', contents: ['forecast', 'temperature'] },
  notes: { name: 'notes', icon: '📝', description: 'Your notes' },
  games: { name: 'games', icon: '🎮', description: 'Mini games', contents: ['snake', 'typing', 'reaction'] },
  vault: { name: 'vault', icon: '🔐', description: 'Secret vault' },
  archive: { name: 'archive', icon: '📦', description: 'Archived content' },
  scenes: { name: 'scenes', icon: '🎭', description: 'Saved scenes' },
}

// Category-to-folder mapping
const categoryFolders: Record<string, { folder: string; icon: string; description: string }> = {
  cinematic: { folder: 'cinema', icon: '🎬', description: 'Cinematic sequences' },
  fun: { folder: 'toys', icon: '🧸', description: 'Playful commands' },
  utility: { folder: 'tools', icon: '🔧', description: 'Utility commands' },
  system: { folder: 'system', icon: '⚙️', description: 'System commands' },
  hidden: { folder: 'vault', icon: '🔐', description: 'Secret vault' },
}

export function getFolders(): Record<string, FolderInfo> {
  const allCommands = getAllCommands()
  const result = { ...baseFolders }

  for (const [cat, info] of Object.entries(categoryFolders)) {
    const contents = allCommands
      .filter(c => c.category === cat)
      .map(c => c.name)
    result[info.folder] = { name: info.folder, icon: info.icon, description: info.description, contents }
  }

  return result
}

export const lsCommand: Command = {
  name: 'ls',
  description: 'List filesystem contents',
  usage: 'ls [path]',
  category: 'filesystem',
  execute: (args, store) => {
    const folders = getFolders()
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
