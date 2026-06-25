import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'
import { triggerConfetti, triggerParticles, triggerFlash } from '../utils/effects'

const hiddenResponses: Record<string, (store: TerminalStore) => void> = {
  '42': (store) => {
    store.pushOutput(
      <div className="text-accent text-center animate-fadeIn">
        <div className="text-6xl mb-2">42</div>
        <div className="text-sm">"The answer to the ultimate question of life, the universe, and everything."</div>
        <div className="text-[10px] text-primary/40 mt-1">— Deep Thought</div>
      </div>
    )
  },
  'banana': (store) => {
    store.pushOutput(
      <div className="text-warning text-xl animate-bounce text-center">
        🍌 BANANA! 🍌
      </div>
    )
    triggerParticles(10)
  },
  'coffee': (store) => {
    store.pushOutput(
      <div className="flex items-center gap-2 text-primary">
        <span>☕</span>
        <span className="text-accent">Here's your virtual coffee. Don't spill it on the keyboard.</span>
      </div>
    )
  },
  'party': (store) => {
    triggerConfetti()
    triggerFlash(200)
    store.pushOutput(
      <div className="text-center animate-fadeIn">
        <div className="text-3xl">🎉🎊🎉🎊🎉</div>
        <div className="text-accent font-bold">PARTY TIME!</div>
        <div className="text-primary/60 text-xs">The terminal is dancing. You just can't see it.</div>
      </div>
    )
    store.unlockCommand('party')
  },
  'rainbow': (store) => {
    const rainbowColors = ['#ef4444', '#f59e0b', '#10b981', '#06b6d4', '#8b5cf6', '#ec4899']
    store.pushOutput(
      <div className="text-center animate-fadeIn">
        {rainbowColors.map((_c, i) => (
          <span key={i} className="text-2xl" style={{ color: rainbowColors[i] }}>🌈</span>
        ))}
        <div className="text-sm mt-1" style={{ background: `linear-gradient(90deg, ${rainbowColors.join(',')})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          EVERYTHING IS RAINBOW
        </div>
      </div>
    )
    store.unlockCommand('rainbow')
  },
  'wow': (store) => {
    store.pushOutput(
      <div className="text-center animate-fadeIn">
        <div className="text-4xl">🤯</div>
        <div className="text-accent text-lg font-bold">WOW</div>
        <div className="text-primary/40 text-xs">Such terminal. Much command. Very human.</div>
      </div>
    )
  },
  'vault': (store) => {
    if (!store.isUnlocked('vault')) {
      store.pushOutput(
        <div className="text-accent animate-pulse">
          🔐 ACCESSING VAULT...
        </div>
      )
      setTimeout(() => {
        store.pushOutput(
          <div className="text-accent-secondary">
            🔓 Vault unlocked. You found the secret vault! Hidden commands revealed.
          </div>
        )
        store.unlockCommand('vault')
        store.unlockCommand('boom')
        store.unlockCommand('midnight')
      }, 2000)
    } else {
      store.pushOutput(
        <span className="text-accent-secondary">🔓 Vault is already open. You found: boom, midnight</span>
      )
    }
  },
  'boom': (store) => {
    triggerFlash(500)
    store.pushOutput(
      <span className="text-warning text-2xl font-bold animate-pulse">💥 BOOM! 💥</span>
    )
  },
  'midnight': (store) => {
    const hour = new Date().getHours()
    store.pushOutput(
      <div className="text-center animate-fadeIn">
        <span className="text-3xl">🌙</span>
        <div className="text-primary/80 text-sm">{hour >= 0 && hour < 5 ? 'It is the witching hour.' : 'It is not midnight, but the spirit is willing.'}</div>
      </div>
    )
  },
}

export const hiddenCommand: Command = {
  name: 'hidden',
  description: '??hidden??',
  usage: 'Try typing something unusual.',
  category: 'hidden',
  hidden: true,
  execute: (args, store) => {
    const input = args.join(' ').toLowerCase()
    const handler = hiddenResponses[input]
    if (handler) {
      handler(store)
      store.pushCommand(input + ' (hidden)')
    } else {
      store.pushOutput(
        <span className="text-primary/40 italic text-xs">Nothing happens. But you feel like you're on the right track...</span>
      )
    }
  },
}
