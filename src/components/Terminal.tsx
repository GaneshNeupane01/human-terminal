import { useRef, useEffect, useReducer } from 'react'
import { terminalStore } from '../store/terminalStore'
import { CommandInput } from './CommandInput'
import { OutputLine } from './OutputLine'
import { Widget } from './Widget'
import { FullscreenEffect } from './FullscreenEffect'

export function Terminal() {
  const [, forceUpdate] = useReducer(x => x + 1, 0)

  useEffect(() => {
    const unsub = terminalStore.subscribe(() => forceUpdate())
    return () => { unsub() }
  }, [])

  const output = terminalStore.output
  const widgets = terminalStore.widgets
  const mode = terminalStore.mode
  const fullscreenEffect = terminalStore.fullscreenEffect

  const scrollRef = useRef<HTMLDivElement>(null)

  // Auto-scroll on new output: keep prompt at max 30% from top
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return

    // Only auto-scroll if user hasn't manually scrolled up
    const distFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight
    if (distFromBottom > 150) return

    const target = Math.max(0, el.scrollHeight - window.innerHeight * 0.3)
    const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight)
    el.scrollTop = Math.min(target, maxScroll)
  }, [output.length, output[output.length - 1]?.id])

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
          Press <span className="text-accent">Esc</span> to exit
        </div>
      </div>
    )
  }

  return (
    <div className="h-full w-full bg-bg relative">
      {fullscreenEffect && <FullscreenEffect type={fullscreenEffect} />}
      <div id="effect-layer" className="fixed inset-0 pointer-events-none z-40" />

      {/* Single unified scrollable terminal — like a real terminal */}
      <div
        ref={scrollRef}
        className="h-full overflow-y-auto px-4 py-3 space-y-0.5"
      >
        {output.length === 0 && widgets.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center animate-fadeIn">
            <div className="text-accent text-lg font-bold tracking-wider mb-1">✦  HUMAN TERMINAL  ✦</div>
            <div className="text-primary/40 text-sm mb-4">Type <span className="text-accent">help</span> to begin.</div>
          </div>
        )}

        {output.map(line => (
          <OutputLine key={line.id} line={line} />
        ))}

        {widgets.length > 0 && (
          <div className="flex flex-wrap gap-3 py-3">
            {widgets.map(w => (
              <Widget key={w.id} widget={w} />
            ))}
          </div>
        )}

        {/* Sticky input stays visible — still part of unified scroll container */}
        <div className="sticky bottom-0 bg-bg pt-2">
          <CommandInput />
        </div>
      </div>
    </div>
  )
}
