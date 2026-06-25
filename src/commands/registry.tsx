import { terminalStore } from '../store/terminalStore'
import { parseCommand } from '../utils/parser'
import { registerCommand, getCommand, setStore } from './commands-core'
import { helpCommand } from './help'
import { weatherCommand } from './weather'
import { clockCommand } from './clock'
import { timerCommand } from './timer'
import { noteCommand } from './note'
import { todoCommand } from './todo'
import { calculateCommand } from './calculate'
import { quoteCommand } from './quote'
import { jokeCommand } from './joke'
import { focusCommand } from './focus'
import { breatheCommand } from './breathe'
import { hackCommand } from './hack'
import { glitchCommand } from './glitch'
import { fireworksCommand } from './fireworks'
import { confettiCommand } from './confetti'
import { asciiCommand } from './ascii'
import { emojiCommand } from './emoji'
import { screensaverCommand } from './screensaver'
import { neonCommand } from './neon'
import { pulseCommand } from './pulse'
import { warpCommand } from './warp'
import { cameraCommand } from './camera'
import { musicCommand } from './music'
import { scanCommand } from './scan'
import { shakeCommand } from './shake'
import { flashCommand } from './flash'
import { retroCommand } from './retro'
import { mirrorCommand } from './mirror'
import { surpriseCommand } from './surprise'
import { hiddenCommand } from './hidden'
import { bootCommand } from './boot'
import { translateCommand } from './translate'
import { lsCommand } from './ls'
import { cdCommand } from './cd'
import { todayCommand } from './today'
import { discoverCommand } from './discover'
import { fortuneCommand } from './fortune'
import { helloCommand } from './hello'
import { achievementsCommand } from './achievements'
import { snakeCommand, typingCommand, reactionCommand } from './games'

import type { TerminalStore } from '../store/terminalStore'

export type { Command } from './commands-core'

export function initCommands() {
  setStore(terminalStore)
  const commands = [
    helpCommand, weatherCommand, clockCommand, timerCommand, noteCommand,
    todoCommand, calculateCommand, quoteCommand, jokeCommand, focusCommand,
    breatheCommand, hackCommand, glitchCommand, fireworksCommand, confettiCommand,
    asciiCommand, emojiCommand, screensaverCommand, neonCommand, pulseCommand,
    warpCommand, cameraCommand, musicCommand, scanCommand, shakeCommand,
    flashCommand, retroCommand, mirrorCommand, surpriseCommand, hiddenCommand,
    bootCommand, translateCommand, lsCommand, cdCommand, todayCommand,
    discoverCommand, fortuneCommand, helloCommand, achievementsCommand,
    snakeCommand, typingCommand, reactionCommand,
  ]
  commands.forEach(registerCommand)
}

export function executeCommand(input: string) {
  if (!input.trim()) return

  const parsed = parseCommand(input)
  const { command: cmdName, args } = parsed

  if (cmdName === 'clear') {
    terminalStore.clearOutput()
    terminalStore.pushCommand(input)
    return
  }

  if (cmdName === 'history') {
    const history = terminalStore.commandHistory
    const lines = history.slice(0, 30).map((h, i) => `  ${i + 1}. ${h.command}`).join('\n')
    terminalStore.pushCommand(input)
    terminalStore.pushOutput(input, 'command')
    terminalStore.pushOutput(
      <pre className="text-accent-secondary text-xs leading-relaxed">{lines}</pre>
    )
    return
  }

  const cmd = getCommand(cmdName)

  if (!cmd) {
    terminalStore.pushCommand(input)
    terminalStore.pushOutput(
      <span className="text-warning">
        Unknown command: <span className="text-primary font-bold">{cmdName}</span>. Type <span className="text-accent">help</span> to see available commands.
      </span>,
      'error'
    )
    return
  }

  if (cmd.hidden && !terminalStore.isUnlocked(cmdName)) {
    terminalStore.pushCommand(input)
    terminalStore.pushOutput(
      <span className="text-warning">Unknown command. Type <span className="text-accent">help</span> to see available commands.</span>,
      'error'
    )
    return
  }

  terminalStore.pushCommand(input)
  terminalStore.pushOutput(input, 'command')

  if (['hack', 'glitch', 'fireworks', 'confetti', 'neon', 'warp', 'scan', 'shake', 'flash', 'pulse', 'retro'].includes(cmdName)) {
    terminalStore.cinematicCount++
  }
  if (['ascii', 'emoji', 'screensaver', 'neon', 'pulse', 'warp', 'retro', 'mirror', 'surprise', 'soundboard'].includes(cmdName)) {
    terminalStore.toyCount++
  }

  const result = cmd.execute(args, terminalStore)
  if (result instanceof Promise) {
    result.catch(err => {
      terminalStore.pushOutput(
        <span className="text-warning">Error: {err instanceof Error ? err.message : 'Something went wrong'}</span>,
        'error'
      )
    })
  }
}
