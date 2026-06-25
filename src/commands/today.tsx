import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'

const facts = [
  "Honey never spoils. Archaeologists found 3000-year-old honey in Egyptian tombs that's still edible.",
  "A day on Venus is longer than a year on Venus.",
  "Octopuses have three hearts and blue blood.",
  "The Eiffel Tower can be 15 cm taller during the summer due to thermal expansion.",
  "Bananas are technically berries, but strawberries aren't.",
  "There are more stars in the universe than grains of sand on all of Earth's beaches.",
  "The human brain can store about 2.5 petabytes of data.",
  "A group of flamingos is called a 'flamboyance'.",
]

const challenges = [
  "Type 'ascii' and appreciate the art.",
  "Run 'weather tokyo' and imagine you're there.",
  "Set a timer for 5 minutes and do a breathing exercise with 'breathe'.",
  "Open 'note' and write one thing you're grateful for.",
  "Trigger 'confetti' — you deserve a celebration.",
  "Try 'ls' and explore the filesystem.",
  "Run 'surprise' and see what happens.",
  "Open a game with 'cd games' then 'ls'.",
]

export const todayCommand: Command = {
  name: 'today',
  description: 'Show today\'s summary — weather, quote, fact, challenge',
  usage: 'today',
  category: 'utility',
  execute: (_args, store) => {
    const now = new Date()
    const dateStr = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
    const fact = facts[Math.floor(Math.random() * facts.length)]
    const challenge = challenges[Math.floor(Math.random() * challenges.length)]

    const quotes = [
      { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
      { text: "Be the change you wish to see in the world.", author: "Mahatma Gandhi" },
      { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
    ]
    const q = quotes[Math.floor(Math.random() * quotes.length)]

    store.pushOutput(
      <div className="space-y-2 animate-fadeIn">
        <div className="text-accent text-sm font-bold">📅 {dateStr}</div>
        <div className="border-l-2 border-accent pl-2">
          <div className="text-primary italic text-xs">"{q.text}"</div>
          <div className="text-accent-secondary text-[10px]">— {q.author}</div>
        </div>
        <div>
          <div className="text-accent-secondary text-xs font-bold">💡 Did you know?</div>
          <div className="text-xs text-primary/80">{fact}</div>
        </div>
        <div>
          <div className="text-success text-xs font-bold">🎯 Daily Challenge</div>
          <div className="text-xs text-primary/80">{challenge}</div>
        </div>
      </div>
    )
  },
}
