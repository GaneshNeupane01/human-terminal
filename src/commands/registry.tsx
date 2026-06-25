import { terminalStore } from '../store/terminalStore'
import { parseCommand, getAliasesForCommand } from '../utils/parser'
import type { ReactNode } from 'react'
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

export interface Command {
  name: string
  aliases?: string[]
  description: string
  usage: string
  category: 'utility' | 'fun' | 'cinematic' | 'system' | 'hidden' | 'filesystem'
  execute: (args: string[], store: TerminalStore) => void | Promise<void>
  hidden?: boolean
}

const commandRegistry = new Map<string, Command>()

export function registerCommand(cmd: Command) {
  commandRegistry.set(cmd.name, cmd)
  cmd.aliases?.forEach(a => commandRegistry.set(a, { ...cmd, name: a }))
}

export function getCommand(name: string): Command | undefined {
  return commandRegistry.get(name)
}

export function getAllCommands(): Command[] {
  const seen = new Set<string>()
  const result: Command[] = []
  for (const cmd of commandRegistry.values()) {
    if (!seen.has(cmd.name)) {
      seen.add(cmd.name)
      if (!cmd.hidden || terminalStore.isUnlocked(cmd.name)) {
        result.push(cmd)
      }
    }
  }
  return result.sort((a, b) => a.name.localeCompare(b.name))
}

export function getCompletionMatches(prefix: string): string[] {
  const matches: string[] = []
  const seen = new Set<string>()
  for (const cmd of commandRegistry.values()) {
    if (!seen.has(cmd.name) && cmd.name.startsWith(prefix)) {
      seen.add(cmd.name)
      if (!cmd.hidden || terminalStore.isUnlocked(cmd.name)) {
        matches.push(cmd.name)
      }
    }
  }
  return matches.sort()
}

export function initCommands() {
  const commands: Command[] = [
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
