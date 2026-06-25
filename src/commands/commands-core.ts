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
let terminalStoreRef: TerminalStore | null = null

export function setStore(store: TerminalStore) {
  terminalStoreRef = store
}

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
      if (!cmd.hidden || (terminalStoreRef && terminalStoreRef.isUnlocked(cmd.name))) {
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
      if (!cmd.hidden || (terminalStoreRef && terminalStoreRef.isUnlocked(cmd.name))) {
        matches.push(cmd.name)
      }
    }
  }
  return matches.sort()
}
