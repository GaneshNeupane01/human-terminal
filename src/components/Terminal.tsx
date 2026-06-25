import { useEffect, useRef, useSyncExternalStore } from 'react'
import { terminalStore } from '../store/terminalStore'
import { CommandInput } from './CommandInput'
import { OutputLine } from './OutputLine'
import { Widget } from './Widget'

export function Terminal() {
  const output = useSyncExternalStore(
    (cb) => terminalStore.subscribe(cb),
    () => terminalStore.output,
    () => []
  )

  const outputRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight
    }
  }, [output])

  const mode = useSyncExternalStore(
    (cb) => terminalStore.subscribe(cb),
    () => terminalStore.mode,
    () => 'normal'
  )

  if (mode === 'focus') {
    return (
      <div className="fixed inset-0 bg-bg flex flex-col items-center justify-center z-40">
        <div className="text-6xl font-bold text-primary tabular-nums mb-2">
          {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
        <div className="text-sm text-primary/30">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </div>
        <div className="absolute bottom-8 text-xs text-primary/20">
          Press <span className="text-accent">Esc</span> to exit focus mode
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full">
      <div ref={outputRef} className="flex-1 overflow-y-auto px-3 py-2 space-y-0.5">
        {output.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center animate-fadeIn">
            <div className="text-accent text-lg font-bold tracking-wider mb-1">✦  HUMAN TERMINAL  ✦</div>
            <div className="text-primary/40 text-sm mb-4">Type <span className="text-accent">help</span> to begin.</div>
          </div>
        )}
        {output.map(line => (
          <OutputLine key={line.id} line={line} />
        ))}
      </div>

      {terminalStore.widgets.length > 0 && (
        <div className="flex-shrink-0 flex gap-2 px-3 py-2 overflow-x-auto border-t border-primary/5">
          {terminalStore.widgets.map(w => (
            <div key={w.id} className="flex-shrink-0">
              <Widget widget={w} />
            </div>
          ))}
        </div>
      )}

      <CommandInput />
    </div>
  )
}
