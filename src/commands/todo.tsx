import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'

export const todoCommand: Command = {
  name: 'todo',
  description: 'Manage your to-do list',
  usage: 'todo [add <text> | list | clear]',
  aliases: ['todos'],
  category: 'utility',
  execute: (args, store) => {
    if (args.length === 0 || args[0] === 'widget') {
      store.addWidget({
        id: '',
        type: 'todo',
        title: 'To-Do List',
        props: {},
      })
      store.pushOutput(<span className="text-accent">📋 To-do widget opened</span>)
      return
    }

    if (args[0] === 'add') {
      const text = args.slice(1).join(' ')
      if (!text) {
        store.pushOutput(<span className="text-warning">Add some text: todo add &lt;task&gt;</span>, 'error')
        return
      }
      store.addTodo({
        id: crypto.randomUUID(),
        text,
        done: false,
        createdAt: Date.now(),
      })
      store.pushOutput(
        <span className="text-success">✅ Added: <span className="text-primary">{text}</span></span>
      )
      return
    }

    if (args[0] === 'list') {
      const todos = store.todos
      if (todos.length === 0) {
        store.pushOutput(<span className="text-primary/60">No todos yet. Add one with <span className="text-accent">todo add &lt;task&gt;</span></span>)
        return
      }
      store.pushOutput(
        <div className="space-y-0.5">
          {todos.map(t => (
            <div key={t.id} className="flex items-center gap-2">
              <span className={t.done ? 'text-success' : 'text-primary/40'}>{t.done ? '✓' : '○'}</span>
              <span className={t.done ? 'line-through text-primary/40' : 'text-primary'}>{t.text}</span>
            </div>
          ))}
        </div>
      )
      return
    }

    if (args[0] === 'clear') {
      store.todos = []
      store.emit()
      store.pushOutput(<span className="text-warning">🗑️ All todos cleared</span>)
      return
    }

    store.pushOutput(
      <span className="text-primary/60">Usage: todo add &lt;text&gt; | todo list | todo clear | todo (opens widget)</span>
    )
  },
}
