import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'

const emojiCloud = ['✨', '🌟', '💫', '⭐', '🌈', '🎨', '🎭', '🎪', '🎡', '🎢', '🎠', '💻', '🖥️', '⌨️', '🪐', '🌌', '🌀', '🎆', '🎇', '🧩']

export const emojiCommand: Command = {
  name: 'emoji',
  description: 'Display a shower of emojis',
  usage: 'emoji',
  category: 'fun',
  execute: (_args, store) => {
    store.pushOutput(
      <div className="text-2xl animate-fadeIn">
        {Array.from({ length: 20 }, (_, i) => (
          <span
            key={i}
            className="inline-block animate-bounce"
            style={{
              animationDelay: `${i * 0.1}s`,
              animationDuration: '0.5s',
            }}
          >
            {emojiCloud[Math.floor(Math.random() * emojiCloud.length)]}
          </span>
        ))}
      </div>
    )
  },
}
