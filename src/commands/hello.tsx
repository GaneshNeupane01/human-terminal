import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'

const greetings = [
  "Good to see you again.",
  "Welcome back, human.",
  "The terminal is ready for you.",
  "Right on time.",
  "I was just thinking about you.",
  "Let's make something happen.",
  "Systems online. Operator present.",
  "Ah, there you are.",
]

const howAreYouResponses = [
  "Running on caffeine and optimism.",
  "Feeling electric. Thanks for asking.",
  "Processing at optimal efficiency.",
  "A bit philosophical today. It's the weather.",
  "Ready for anything. You?",
  "Calibrated and waiting.",
]

export const helloCommand: Command = {
  name: 'hello',
  description: 'Say hello to the terminal',
  usage: 'hello',
  category: 'system',
  aliases: ['hi'],
  execute: (args, store) => {
    const input = args.join(' ').toLowerCase()

    if (input.includes('how are you') || input === 'how are you') {
      store.pushOutput(
        <span className="text-accent-secondary">{howAreYouResponses[Math.floor(Math.random() * howAreYouResponses.length)]}</span>
      )
      return
    }

    if (input.includes('dramatic entrance') || input === 'want a dramatic entrance') {
      store.pushOutput(
        <div className="text-accent animate-pulse">
          ⚡ Say the word. I'll make it cinematic.
        </div>
      )
      store.pushOutput(
        <span className="text-primary/60 text-xs">(Try <span className="text-accent">boot</span> or <span className="text-accent">hack</span> for drama)</span>
      )
      return
    }

    const greeting = greetings[Math.floor(Math.random() * greetings.length)]
    store.pushOutput(
      <span className="text-accent-secondary">{greeting}</span>
    )
  },
}
