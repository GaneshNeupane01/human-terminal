import { useState, useRef, useEffect, useCallback } from 'react'
import { terminalStore } from '../store/terminalStore'
import { executeCommand, getCompletionMatches } from '../commands/registry'

export function CommandInput() {
  const [input, setInput] = useState('')
  const [historyIdx, setHistoryIdx] = useState(-1)
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [selectedSuggestion, setSelectedSuggestion] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)

  const focusInput = useCallback(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSuggestions([])
        setSelectedSuggestion(-1)
        return
      }

      if (e.ctrlKey && e.key === 'k') {
        e.preventDefault()
        inputRef.current?.focus()
        inputRef.current?.select()
        return
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    if (terminalStore.mode === 'focus') {
      document.body.style.cursor = 'none'
    } else {
      document.body.style.cursor = ''
    }
    return () => { document.body.style.cursor = '' }
  }, [terminalStore.mode])

  useEffect(() => {
    const handleGlobal = (e: KeyboardEvent) => {
      if (terminalStore.mode === 'focus') {
        if (e.key === 'Escape') {
          terminalStore.toggleMode('focus')
          return
        }
      }

      if (e.key === 'Escape') {
        setSuggestions([])
        focusInput()
      }
    }
    window.addEventListener('keydown', handleGlobal)
    return () => window.removeEventListener('keydown', handleGlobal)
  }, [focusInput])

  useEffect(() => {
    focusInput()
  }, [focusInput])

  useEffect(() => {
    const unsub = terminalStore.subscribe(() => {
      if (terminalStore.mode !== 'focus') {
        focusInput()
      }
    })
    return () => { unsub() }
  }, [focusInput])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return
    executeCommand(input)
    setInput('')
    setHistoryIdx(-1)
    setSuggestions([])
    setSelectedSuggestion(-1)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Tab') {
      e.preventDefault()
      if (suggestions.length > 0) {
        const idx = selectedSuggestion >= 0 ? selectedSuggestion : 0
        setInput(suggestions[idx] + ' ')
        setSuggestions([])
        setSelectedSuggestion(-1)
      } else {
        const matches = getCompletionMatches(input)
        if (matches.length === 1) {
          setInput(matches[0] + ' ')
        } else if (matches.length > 1) {
          setSuggestions(matches)
          setSelectedSuggestion(0)
        }
      }
      return
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (suggestions.length > 0) {
        setSelectedSuggestion(prev => Math.min(prev + 1, suggestions.length - 1))
        return
      }
      const newIdx = Math.min(historyIdx + 1, terminalStore.history.length - 1)
      if (newIdx >= 0 && newIdx < terminalStore.history.length) {
        setHistoryIdx(newIdx)
        setInput(terminalStore.history[terminalStore.history.length - 1 - newIdx])
      }
      return
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (suggestions.length > 0) {
        setSelectedSuggestion(prev => Math.max(prev - 1, 0))
        return
      }
      const newIdx = historyIdx + 1
      if (newIdx < terminalStore.history.length) {
        setHistoryIdx(newIdx)
        setInput(terminalStore.history[terminalStore.history.length - 1 - newIdx])
      }
      return
    }

    if (e.key === 'Enter') {
      if (suggestions.length > 0 && selectedSuggestion >= 0) {
        e.preventDefault()
        setInput(suggestions[selectedSuggestion] + ' ')
        setSuggestions([])
        setSelectedSuggestion(-1)
        return
      }
    }

    setHistoryIdx(-1)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    setInput(val)
  }

  return (
    <div className="flex-shrink-0 border-t border-primary/10">
      {suggestions.length > 0 && (
        <div className="flex flex-wrap gap-1 px-2 py-1 bg-accent/5 border-b border-accent/10">
          {suggestions.map((s, i) => (
            <button
              key={s}
              onClick={() => {
                setInput(s + ' ')
                setSuggestions([])
                inputRef.current?.focus()
              }}
              className={`text-xs px-1.5 py-0.5 rounded transition-colors ${
                i === selectedSuggestion
                  ? 'bg-accent/20 text-accent'
                  : 'text-primary/60 hover:text-primary hover:bg-primary/5'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      )}
      <form onSubmit={handleSubmit} className="flex items-center px-3 py-2 gap-2">
        <span className="text-accent text-sm font-bold select-none" aria-hidden="true">{'>'}</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={terminalStore.mode === 'focus' ? '' : 'Type a command...'}
          className="flex-1 bg-transparent text-primary text-sm outline-none border-none placeholder-primary/20"
          autoComplete="off"
          spellCheck={false}
          autoFocus
          aria-label="Command input"
        />
        {input.length > 0 && (
          <button
            type="submit"
            className="text-accent text-xs hover:text-accent-secondary transition-colors"
            aria-label="Execute command"
          >
            ⏎
          </button>
        )}
      </form>
    </div>
  )
}
