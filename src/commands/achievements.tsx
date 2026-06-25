import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'

export const achievementsCommand: Command = {
  name: 'achievements',
  description: 'View your unlocked achievements',
  usage: 'achievements',
  aliases: ['achieve', 'trophies'],
  category: 'system',
  execute: (_args, store) => {
    const achievements = store.achievements
    const unlocked = achievements.filter(a => a.unlockedAt)
    const locked = achievements.filter(a => !a.unlockedAt)

    store.pushOutput(
      <div className="space-y-2 animate-fadeIn">
        <div className="text-accent text-sm font-bold">🏆 Achievements</div>
        {unlocked.length === 0 && (
          <div className="text-primary/60 text-xs">No achievements yet. Start exploring!</div>
        )}
        {unlocked.map(a => (
          <div key={a.id} className="flex items-center gap-2 border border-success/20 rounded p-1.5">
            <span className="text-lg">{a.icon}</span>
            <div>
              <div className="text-success text-xs font-bold">{a.name}</div>
              <div className="text-primary/60 text-[10px]">{a.description}</div>
            </div>
          </div>
        ))}
        {locked.length > 0 && (
          <div className="mt-2">
            <div className="text-primary/40 text-[10px] uppercase tracking-wider mb-1">🔒 Locked</div>
            <div className="grid grid-cols-2 gap-1">
              {locked.map(a => (
                <div key={a.id} className="text-primary/30 text-[10px]">
                  {a.icon} {a.name} — ???
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    )
  },
}
