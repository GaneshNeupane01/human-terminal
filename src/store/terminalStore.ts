import type { ReactNode } from 'react'

export interface OutputLine {
  id: string
  content: ReactNode
  type: 'command' | 'response' | 'error' | 'system' | 'cinematic'
  timestamp: number
}

export interface Widget {
  id: string
  type: string
  title: string
  props: Record<string, unknown>
  position?: { x: number; y: number }
  minimized?: boolean
}

export interface Note {
  id: string
  title: string
  content: string
  createdAt: number
  updatedAt: number
}

export interface Todo {
  id: string
  text: string
  done: boolean
  createdAt: number
}

export interface Achievement {
  id: string
  name: string
  description: string
  unlockedAt?: number
  icon: string
}

export interface Scene {
  id: string
  name: string
  widgets: Widget[]
  effects: string[]
}

export interface CommandHistory {
  command: string
  timestamp: number
}

export type TerminalMode = 'normal' | 'focus' | 'camera' | 'music' | 'screensaver'

const STORAGE_KEYS = {
  notes: 'ht_notes',
  todos: 'ht_todos',
  history: 'ht_history',
  workspace: 'ht_workspace',
  achievements: 'ht_achievements',
  scenes: 'ht_scenes',
  settings: 'ht_settings',
  commandHistory: 'ht_command_history',
  unlockedCommands: 'ht_unlocked',
} as const

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function saveToStorage(key: string, data: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch { /* empty */ }
}

type Listener = () => void

export class TerminalStore {
  private listeners = new Set<Listener>()

  output: OutputLine[] = []
  widgets: Widget[] = []
  notes: Note[] = loadFromStorage<Note[]>(STORAGE_KEYS.notes, [])
  todos: Todo[] = loadFromStorage<Todo[]>(STORAGE_KEYS.todos, [])
  history: string[] = loadFromStorage<string[]>(STORAGE_KEYS.history, [])
  commandHistory: CommandHistory[] = loadFromStorage<CommandHistory[]>(STORAGE_KEYS.commandHistory, [])
  achievements: Achievement[] = loadFromStorage<Achievement[]>(STORAGE_KEYS.achievements, [
    { id: 'first_command', name: 'First Steps', description: 'Run your first command', icon: '🚀', unlockedAt: 0 },
    { id: 'explorer', name: 'Explorer', description: 'Use 20 commands', icon: '🗺️', unlockedAt: 0 },
    { id: 'meteorologist', name: 'Meteorologist', description: 'Check the weather', icon: '🌤️', unlockedAt: 0 },
    { id: 'secret_hunter', name: 'Secret Hunter', description: 'Discover a hidden command', icon: '🔍', unlockedAt: 0 },
    { id: 'night_owl', name: 'Night Owl', description: 'Visit after midnight', icon: '🦉', unlockedAt: 0 },
    { id: 'director', name: 'Director', description: 'Trigger 5 cinematic effects', icon: '🎬', unlockedAt: 0 },
    { id: 'toy_collector', name: 'Toy Collector', description: 'Try 10 playful commands', icon: '🎮', unlockedAt: 0 },
    { id: 'glitch_artist', name: 'Glitch Artist', description: 'Use glitch mode', icon: '✨', unlockedAt: 0 },
  ])
  scenes: Scene[] = loadFromStorage<Scene[]>(STORAGE_KEYS.scenes, [])
  unlockedCommands: string[] = loadFromStorage<string[]>(STORAGE_KEYS.unlockedCommands, [])
  commandCount: number = 0
  cinematicCount: number = 0
  toyCount: number = 0
  mode: TerminalMode = 'normal'
  input: string = ''
  totalCommandCount: number = 0
  currentPath: string = '~'
  fullscreenEffect: string | null = null
  audioContext: AudioContext | null = null
  musicSource: AudioBufferSourceNode | OscillatorNode | null = null

  subscribe(listener: Listener) {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  emit() {
    this.listeners.forEach(l => l())
  }

  pushOutput(content: ReactNode, type: OutputLine['type'] = 'response') {
    const line: OutputLine = {
      id: crypto.randomUUID(),
      content,
      type,
      timestamp: Date.now(),
    }
    this.output = [...this.output, line]
    this.emit()
    return line
  }

  clearOutput() {
    this.output = []
    this.emit()
  }

  addWidget(widget: Widget) {
    widget.id = crypto.randomUUID()
    this.widgets = [...this.widgets, widget]
    this.saveWorkspace()
    this.emit()
  }

  removeWidget(id: string) {
    this.widgets = this.widgets.filter(w => w.id !== id)
    this.saveWorkspace()
    this.emit()
  }

  updateWidget(id: string, updates: Partial<Widget>) {
    this.widgets = this.widgets.map(w => w.id === id ? { ...w, ...updates } : w)
    this.saveWorkspace()
    this.emit()
  }

  clearWidgets() {
    this.widgets = []
    this.saveWorkspace()
    this.emit()
  }

  private saveWorkspace() {
    saveToStorage(STORAGE_KEYS.workspace, this.widgets)
  }

  pushCommand(cmd: string) {
    this.history = [...this.history, cmd]
    if (this.history.length > 200) this.history = this.history.slice(-200)
    saveToStorage(STORAGE_KEYS.history, this.history)

    this.commandHistory = [{ command: cmd, timestamp: Date.now() }, ...this.commandHistory]
    if (this.commandHistory.length > 100) this.commandHistory = this.commandHistory.slice(0, 100)
    saveToStorage(STORAGE_KEYS.commandHistory, this.commandHistory)

    this.totalCommandCount++
    this.commandCount++
    this.emit()

    this.checkAchievements()
  }

  addNote(note: Note) {
    this.notes = [note, ...this.notes]
    saveToStorage(STORAGE_KEYS.notes, this.notes)
    this.emit()
  }

  updateNote(id: string, updates: Partial<Note>) {
    this.notes = this.notes.map(n => n.id === id ? { ...n, ...updates, updatedAt: Date.now() } : n)
    saveToStorage(STORAGE_KEYS.notes, this.notes)
    this.emit()
  }

  deleteNote(id: string) {
    this.notes = this.notes.filter(n => n.id !== id)
    saveToStorage(STORAGE_KEYS.notes, this.notes)
    this.emit()
  }

  addTodo(todo: Todo) {
    this.todos = [...this.todos, todo]
    saveToStorage(STORAGE_KEYS.todos, this.todos)
    this.emit()
  }

  toggleTodo(id: string) {
    this.todos = this.todos.map(t => t.id === id ? { ...t, done: !t.done } : t)
    saveToStorage(STORAGE_KEYS.todos, this.todos)
    this.emit()
  }

  deleteTodo(id: string) {
    this.todos = this.todos.filter(t => t.id !== id)
    saveToStorage(STORAGE_KEYS.todos, this.todos)
    this.emit()
  }

  unlockCommand(cmd: string) {
    if (!this.unlockedCommands.includes(cmd)) {
      this.unlockedCommands = [...this.unlockedCommands, cmd]
      saveToStorage(STORAGE_KEYS.unlockedCommands, this.unlockedCommands)
      this.emit()
    }
  }

  isUnlocked(cmd: string): boolean {
    return this.unlockedCommands.includes(cmd)
  }

  toggleMode(mode: TerminalMode) {
    this.mode = this.mode === mode ? 'normal' : mode
    this.emit()
  }

  setFullscreenEffect(effect: string | null) {
    this.fullscreenEffect = effect
    this.emit()
  }

  setPath(path: string) {
    this.currentPath = path
    this.emit()
  }

  checkAchievements() {
    let changed = false

    const update = (id: string) => {
      const a = this.achievements.find(ac => ac.id === id)
      if (a && !a.unlockedAt) {
        a.unlockedAt = Date.now()
        changed = true
      }
    }

    if (this.totalCommandCount >= 1) update('first_command')
    if (this.totalCommandCount >= 20) update('explorer')
    if (this.cinematicCount >= 5) update('director')
    if (this.toyCount >= 10) update('toy_collector')

    if (changed) {
      saveToStorage(STORAGE_KEYS.achievements, this.achievements)
      this.emit()
    }
  }
}

export const terminalStore = new TerminalStore()
