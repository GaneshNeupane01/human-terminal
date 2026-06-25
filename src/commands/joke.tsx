import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'

const jokes = [
  { setup: "Why do programmers prefer dark mode?", punchline: "Because light attracts bugs." },
  { setup: "What do you call a fake noodle?", punchline: "An impasta." },
  { setup: "Why did the scarecrow win an award?", punchline: "Because he was outstanding in his field." },
  { setup: "What do you call a bear with no teeth?", punchline: "A gummy bear." },
  { setup: "Why don't scientists trust atoms?", punchline: "Because they make up everything." },
  { setup: "What do you call a fish wearing a bowtie?", punchline: "Sofishticated." },
  { setup: "Why did the bicycle fall over?", punchline: "Because it was two-tired." },
  { setup: "What's orange and sounds like a parrot?", punchline: "A carrot." },
  { setup: "Why don't eggs tell jokes?", punchline: "They'd crack each other up." },
  { setup: "What do you call a pile of cats?", punchline: "A meow-ntain." },
  { setup: "Why was the math book sad?", punchline: "Because it had too many problems." },
  { setup: "How does a penguin build its house?", punchline: "Igloos it together." },
]

export const jokeCommand: Command = {
  name: 'joke',
  description: 'Tell a random joke',
  usage: 'joke',
  category: 'utility',
  execute: (_args, store) => {
    const joke = jokes[Math.floor(Math.random() * jokes.length)]
    store.pushOutput(
      <div className="animate-fadeIn">
        <div className="text-primary text-sm">{joke.setup}</div>
        <div className="text-accent text-sm mt-1 font-bold">{joke.punchline}</div>
      </div>
    )
  },
}
