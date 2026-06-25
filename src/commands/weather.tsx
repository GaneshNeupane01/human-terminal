import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'
import { triggerParticles } from '../utils/effects'

export const weatherCommand: Command = {
  name: 'weather',
  description: 'Check the weather for a city',
  usage: 'weather [city]',
  category: 'utility',
  execute: (args, store) => {
    const city = args.join(' ') || 'New York'

    store.pushOutput(
      <div className="py-2 animate-fadeIn">
        <div className="text-accent text-sm font-bold mb-1">🌤️  Weather for {city}</div>
        <div className="flex items-center gap-3">
          <span className="text-3xl">☀️</span>
          <div>
            <div className="text-2xl font-bold text-primary">72°F</div>
            <div className="text-xs text-primary/60">Sunny · Humidity: 45% · Wind: 8 mph</div>
          </div>
        </div>
        <div className="text-[10px] text-primary/30 mt-1">
          Data simulated for demo. Real API integration coming soon.
        </div>
      </div>
    )

    triggerParticles(10)
  },
}
