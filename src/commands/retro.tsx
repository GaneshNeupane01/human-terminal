import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'

export const retroCommand: Command = {
  name: 'retro',
  description: 'Toggle retro terminal mode',
  usage: 'retro',
  category: 'fun',
  execute: (_args, store) => {
    store.pushOutput(
      <div className="text-[#33ff33] font-bold animate-fadeIn" style={{ fontFamily: '"Courier New", monospace' }}>
        <pre className="text-xs">
{'                                                                                '}
{'  ██▀███   ▄▄█▀▀▀▄▄  ▄▄▄▄▄▄▄▄ ▄▄▄▄▄▄▄▄ '}
{' ██╔ ████▄ ██▀▀▀▀▀▀  ▀▀▀▄█▄▄▀▀ ▀▀▀▄█▄▄▀▀ '}
{' █████████ ████████      ██        ██      '}
{'  ▀██╗ ██▄▀ ▀▀▀▀▀▀▀▀    ▀▀        ▀▀      '}
{'   ▀▀▀▀▀                                    '}
        </pre>
        <div className="text-sm">RETRO MODE ENGAGED</div>
        <div className="text-[10px] opacity-60">It's 1984 somewhere.</div>
      </div>
    )
  },
}
