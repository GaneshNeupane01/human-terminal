import { Command } from './registry'
import { getAllCommands, getCommand } from './commands-core'
import type { TerminalStore } from '../store/terminalStore'
import { getAliasesForCommand } from '../utils/parser'

const categoryNames: Record<string, string> = {
  system: '⚡ System',
  utility: '🛠️  Utilities',
  fun: '🎮 Fun & Toys',
  cinematic: '🎬 Cinematic',
  filesystem: '📁 Filesystem',
}

export const helpCommand: Command = {
  name: 'help',
  description: 'Show available commands or help for a specific command',
  usage: 'help [command]',
  category: 'system',
  execute: (args, store) => {
    if (args.length > 0) {
      const subCmd = args.join(' ')
      const cmd = getCommand(subCmd)
      if (cmd) {
        const aliases: string[] = []
        if (cmd.aliases) aliases.push(...cmd.aliases)
        getAliasesForCommand(cmd.name).forEach(a => {
          if (!aliases.includes(a)) aliases.push(a)
        })

        store.pushOutput(
          <div className="space-y-1">
            <div className="text-accent text-lg font-bold">{cmd.name}</div>
            <div className="text-primary/80">{cmd.description}</div>
            <div className="text-accent-secondary">Usage: <span className="text-primary">{cmd.usage}</span></div>
            {aliases.length > 0 && (
              <div className="text-primary/60 text-xs">Aliases: {aliases.join(', ')}</div>
            )}
          </div>
        )
        return
      }
      store.pushOutput(
        <span className="text-warning">No help found for "{subCmd}"</span>,
        'error'
      )
      return
    }

    const commands = getAllCommands()
    const categories: Record<string, typeof commands> = {}

    commands.forEach(cmd => {
      const cat = cmd.category || 'utility'
      if (!categories[cat]) categories[cat] = []
      categories[cat].push(cmd)
    })

    store.pushOutput(
      <div className="space-y-3">
        <div className="text-accent text-lg font-bold mb-1">✦  HUMAN TERMINAL  ✦</div>
        <div className="text-primary/60 text-xs mb-2">Type <span className="text-accent">help &lt;command&gt;</span> for details on any command</div>
        {Object.entries(categories).map(([cat, cmds]) => (
          <div key={cat}>
            <div className="text-accent-secondary text-xs font-bold uppercase tracking-wider mb-1">
              {categoryNames[cat] || cat}
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-0.5">
              {cmds.map(cmd => (
                <div key={cmd.name} className="flex items-center gap-1">
                  <span className="text-primary text-xs">{cmd.name}</span>
                  <span className="text-primary/40 text-[10px] truncate">— {cmd.description}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
        <div className="text-primary/40 text-[10px] mt-2">
          Use <span className="text-accent">↑↓</span> for history · <span className="text-accent">Tab</span> for autocomplete · <span className="text-accent">Ctrl+K</span> to search
        </div>
      </div>
    )
  },
}
