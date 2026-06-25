import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'

const fortunes = [
  "A thrilling time is in your future.",
  "Your terminal skills will lead to great things.",
  "Adventure awaits behind the next command.",
  "The command you seek is hidden in plain sight.",
  "A secret discovery will brighten your day.",
  "Someone is thinking of you right now.",
  "You will soon receive good news in an unusual way.",
  "Curiosity is your compass today.",
  "The terminal has a surprise for you. Type 'surprise'.",
  "Today is a good day to try something new.",
  "The answer is 42. But what was the question?",
  "A moment of stillness will reveal the next step.",
  "Fortune favors the brave — and the curious.",
  "Something wonderful is about to happen. Just type.",
  "The screen is a mirror. What do you see?",
  "Your next breakthrough will come from play.",
]

export const fortuneCommand: Command = {
  name: 'fortune',
  description: 'Get a daily fortune',
  usage: 'fortune',
  category: 'utility',
  execute: (_args, store) => {
    const fortune = fortunes[Math.floor(Math.random() * fortunes.length)]
    store.pushOutput(
      <div className="border border-accent/30 rounded-lg p-3 text-center animate-fadeIn">
        <div className="text-2xl mb-1">🔮</div>
        <div className="text-accent text-sm italic">"{fortune}"</div>
        <div className="text-[10px] text-primary/40 mt-1">— Terminal Fortune</div>
      </div>
    )
  },
}
