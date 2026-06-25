import { useState } from 'react'
import { terminalStore } from '../store/terminalStore'

export function TodoWidget() {
  const [text, setText] = useState('')

  const handleAdd = () => {
    if (!text.trim()) return
    terminalStore.addTodo({
      id: crypto.randomUUID(),
      text: text.trim(),
      done: false,
      createdAt: Date.now(),
    })
    setText('')
  }

  return (
    <div className="space-y-2 py-2">
      <form
        onSubmit={e => { e.preventDefault(); handleAdd() }}
        className="flex items-center gap-2"
      >
        <input
          type="text"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Add a task..."
          className="flex-1 bg-transparent text-primary text-xs outline-none border-b border-primary/20 pb-1 placeholder-primary/20 focus:border-accent transition-colors"
        />
        <button
          type="submit"
          className="text-xs px-2 py-0.5 rounded bg-accent/10 text-accent hover:bg-accent/20 transition-colors"
        >
          +
        </button>
      </form>
      <div className="space-y-1 max-h-32 overflow-y-auto">
        {terminalStore.todos.length === 0 && (
          <div className="text-[10px] text-primary/30 text-center py-2">No tasks yet</div>
        )}
        {terminalStore.todos.map(t => (
          <div key={t.id} className="flex items-center gap-2 group">
            <button
              onClick={() => terminalStore.toggleTodo(t.id)}
              className={`text-xs flex-shrink-0 transition-colors ${t.done ? 'text-success' : 'text-primary/30 hover:text-primary/60'}`}
            >
              {t.done ? '✓' : '○'}
            </button>
            <span
              className={`text-xs flex-1 ${t.done ? 'line-through text-primary/40' : 'text-primary/80'}`}
            >
              {t.text}
            </span>
            <button
              onClick={() => terminalStore.deleteTodo(t.id)}
              className="text-[10px] text-primary/20 hover:text-warning opacity-0 group-hover:opacity-100 transition-all"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
