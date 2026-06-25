import { useState } from 'react'
import { terminalStore } from '../store/terminalStore'

interface Props {
  initialText?: string
}

export function NoteWidget({ initialText }: Props) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState(initialText || '')
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    if (!title.trim() || !content.trim()) return
    terminalStore.addNote({
      id: crypto.randomUUID(),
      title: title.trim(),
      content: content.trim(),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    })
    setSaved(true)
    setTitle('')
    setContent('')
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="space-y-2 py-2">
      <input
        type="text"
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Note title..."
        className="w-full bg-transparent text-primary text-sm border-b border-primary/20 pb-1 outline-none placeholder-primary/20 focus:border-accent transition-colors"
      />
      <textarea
        value={content}
        onChange={e => setContent(e.target.value)}
        placeholder="Write something..."
        rows={3}
        className="w-full bg-transparent text-primary/80 text-xs outline-none resize-none placeholder-primary/20"
      />
      <div className="flex items-center gap-2">
        <button
          onClick={handleSave}
          className="text-xs px-2 py-0.5 rounded bg-accent/10 text-accent hover:bg-accent/20 transition-colors"
        >
          💾 Save
        </button>
        {saved && <span className="text-success text-xs">✓ Saved!</span>}
      </div>
      {terminalStore.notes.length > 0 && (
        <div className="mt-2 border-t border-primary/10 pt-2">
          <div className="text-[10px] text-primary/40 mb-1">Saved notes</div>
          {terminalStore.notes.slice(0, 3).map(n => (
            <div key={n.id} className="text-xs text-primary/60 truncate">
              📄 {n.title}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
