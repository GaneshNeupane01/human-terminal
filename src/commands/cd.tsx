import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'
import { getFolders } from './ls'

export const cdCommand: Command = {
  name: 'cd',
  description: 'Navigate the virtual filesystem',
  usage: 'cd <directory>',
  category: 'filesystem',
  execute: (args, store) => {
    const folders = getFolders()
    const target = args[0]
    if (!target) {
      store.pushOutput(<span className="text-primary/60">Current path: <span className="text-accent">{store.currentPath}</span></span>)
      return
    }

    if (target === '..' || target === '/') {
      store.setPath('~')
      store.pushOutput(<span className="text-primary/60">Returned to <span className="text-accent">~</span></span>)
      return
    }

    const folder = folders[target]
    if (folder) {
      const newPath = store.currentPath === '~' ? `~/${target}` : `${store.currentPath}/${target}`
      store.setPath(newPath)
      store.pushOutput(
        <div className="animate-fadeIn">
          <div className="text-accent-secondary text-xs">📍 Entered <span className="text-primary">{newPath}</span></div>
          <div className="text-primary/60 text-[10px]">{folder.description}</div>
          {folder.contents && (
            <div className="text-xs mt-1 text-primary/80">
              Contents: {folder.contents.join(', ')}
            </div>
          )}
        </div>
      )
    } else {
      store.pushOutput(
        <span className="text-warning">cd: no such directory: <span className="text-primary">{target}</span></span>,
        'error'
      )
    }
  },
}
