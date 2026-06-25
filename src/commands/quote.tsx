import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'

const quotes = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Innovation distinguishes between a leader and a follower.", author: "Steve Jobs" },
  { text: "Stay hungry, stay foolish.", author: "Steve Jobs" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { text: "Be yourself; everyone else is already taken.", author: "Oscar Wilde" },
  { text: "Two roads diverged in a wood, and I—I took the one less traveled by.", author: "Robert Frost" },
  { text: "The only impossible journey is the one you never begin.", author: "Tony Robbins" },
  { text: "Everything you can imagine is real.", author: "Pablo Picasso" },
  { text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
  { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb" },
  { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein" },
  { text: "Creativity is intelligence having fun.", author: "Albert Einstein" },
  { text: "The human terminal is just a reflection of the mind behind it.", author: "HUMAN TERMINAL" },
]

export const quoteCommand: Command = {
  name: 'quote',
  description: 'Get an inspiring quote',
  usage: 'quote',
  category: 'utility',
  execute: (_args, store) => {
    const q = quotes[Math.floor(Math.random() * quotes.length)]
    store.pushOutput(
      <div className="py-1 border-l-2 border-accent pl-3 animate-fadeIn">
        <div className="text-primary italic text-sm">"{q.text}"</div>
        <div className="text-accent-secondary text-xs mt-1">— {q.author}</div>
      </div>
    )
  },
}
