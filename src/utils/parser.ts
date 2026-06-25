export interface ParsedCommand {
  command: string
  args: string[]
  raw: string
}

const naturalAliases: Record<string, string> = {
  'what is the weather': 'weather',
  'weather in': 'weather',
  'temperature in': 'weather',
  'forecast': 'weather',
  'show me the weather': 'weather',
  'tell me a joke': 'joke',
  'make me laugh': 'joke',
  'give me a quote': 'quote',
  'inspire me': 'quote',
  'show fake code rain': 'hack',
  'play hacker animation': 'hack',
  'make it look like a hacker movie': 'hack',
  'give me a glitch effect': 'glitch',
  'set a timer': 'timer',
  'start timer': 'timer',
  'take a note': 'note',
  'write a note': 'note',
  'show my notes': 'note',
  'add todo': 'todo',
  'add task': 'todo',
  'show todos': 'todo',
  'calculate': 'calculate',
  'what is': 'calculate',
  'translate': 'translate',
  'start focus': 'focus',
  'focus mode': 'focus',
  'breathing exercise': 'breathe',
  'breathe with me': 'breathe',
  'play': 'play',
  'show': 'show',
}

export function parseCommand(input: string): ParsedCommand {
  const trimmed = input.trim().replace(/\s+/g, ' ')

  if (!trimmed) return { command: '', args: [], raw: '' }

  const lower = trimmed.toLowerCase()

  for (const [phrase, cmd] of Object.entries(naturalAliases)) {
    if (lower.startsWith(phrase)) {
      const rest = trimmed.slice(phrase.length).trim()
      return { command: cmd, args: rest ? rest.split(/\s+/) : [], raw: trimmed }
    }
  }

  const parts = trimmed.split(/\s+/)
  const command = parts[0].toLowerCase()
  const args = parts.slice(1)

  if (command === 'what' || command === 'show' || command === 'play') {
    if (args.length > 0) {
      const sub = args.join(' ')
      if (naturalAliases[sub]) {
        return { command: naturalAliases[sub], args: [], raw: trimmed }
      }
    }
  }

  return { command, args, raw: trimmed }
}

export function getAliasesForCommand(cmd: string): string[] {
  return Object.entries(naturalAliases)
    .filter(([, v]) => v === cmd)
    .map(([k]) => k)
}
