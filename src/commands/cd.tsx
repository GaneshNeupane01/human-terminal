import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'
import { folders } from './ls'

export const cdCommand: Command = {
  name: 'cd',
  description: 'Navigate the filesystem',
  usage: 'cd <directory>',
  category: 'filesystem',
  execute: (args, store) => {
    const target = args[0]
    if (!target) {
      store.pushOutput(<span className="text-primary/60">At the root. Use <span className="text-accent">ls</span> to see contents.</span>)
      return
    }

    if (target === '..' || target === '/') {
      store.pushOutput(<span className="text-primary/60">Returned to root.</span>)
      return
    }

    const folder = folders[target]
    if (folder) {
      store.pushOutput(
        <div className="animate-fadeIn">
          <div className="text-accent-secondary text-xs">📂 Entered {target}/</div>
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
        <span className="text-warning">cd: no such directory: {target}</span>,
        'error'
      )
    }
  },
}
