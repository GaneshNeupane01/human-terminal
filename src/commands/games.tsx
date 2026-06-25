import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'

function createGameCommand(name: string, description: string, gameType: string): Command {
  return {
    name,
    description,
    usage: name,
    category: 'fun' as const,
    execute: (_args: string[], store: TerminalStore) => {
      store.addWidget({
        id: '',
        type: gameType,
        title: name.charAt(0).toUpperCase() + name.slice(1),
        props: {},
      })
      store.pushOutput(
        <span className="text-accent-secondary">🎮 {name} launched!</span>
      )
    },
  }
}

export const snakeCommand = createGameCommand('snake', 'Play the classic Snake game', 'snake')
export const typingCommand = createGameCommand('typing', 'Test your typing speed', 'typing_test')
export const reactionCommand = createGameCommand('reaction', 'Test your reaction time', 'reaction_test')
