import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'

const sounds = ['rain', 'forest', 'ocean', 'cafe', 'synth', 'lofi', 'white noise']

function createAudioContext(store: TerminalStore): AudioContext | null {
  try {
    if (!store.audioContext) {
      store.audioContext = new AudioContext()
    }
    if (store.audioContext.state === 'suspended') {
      store.audioContext.resume()
    }
    return store.audioContext
  } catch {
    return null
  }
}

function playLofi(store: TerminalStore) {
  const ctx = createAudioContext(store)
  if (!ctx) return

  const osc1 = ctx.createOscillator()
  const osc2 = ctx.createOscillator()
  const gain1 = ctx.createGain()
  const gain2 = ctx.createGain()
  const filter = ctx.createBiquadFilter()

  filter.type = 'lowpass'
  filter.frequency.value = 400

  osc1.type = 'sawtooth'
  osc1.frequency.value = 130.81 // C3

  osc2.type = 'triangle'
  osc2.frequency.value = 261.63 // C4

  gain1.gain.value = 0.03
  gain2.gain.value = 0.02

  osc1.connect(gain1).connect(filter).connect(ctx.destination)
  osc2.connect(gain2).connect(filter).connect(ctx.destination)
  osc1.start()
  osc2.start()

  store.musicSource = osc1

  return () => {
    osc1.stop()
    osc2.stop()
  }
}

function playRain(store: TerminalStore) {
  const ctx = createAudioContext(store)
  if (!ctx) return

  const bufferSize = ctx.sampleRate * 2
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
  const data = buffer.getChannelData(0)

  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.sqrt(Math.random())
  }

  const source = ctx.createBufferSource()
  source.buffer = buffer
  source.loop = true

  const gain = ctx.createGain()
  gain.gain.value = 0.15

  const filter = ctx.createBiquadFilter()
  filter.type = 'highpass'
  filter.frequency.value = 2000

  source.connect(filter).connect(gain).connect(ctx.destination)
  source.start()

  store.musicSource = source

  return () => source.stop()
}

function playOcean(store: TerminalStore) {
  const ctx = createAudioContext(store)
  if (!ctx) return

  const bufferSize = ctx.sampleRate * 4
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
  const data = buffer.getChannelData(0)

  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * 0.5
  }

  const source = ctx.createBufferSource()
  source.buffer = buffer
  source.loop = true

  const gain = ctx.createGain()
  gain.gain.value = 0.12

  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 800

  const lfo = ctx.createOscillator()
  const lfoGain = ctx.createGain()
  lfo.frequency.value = 0.1
  lfoGain.gain.value = 300
  lfo.connect(lfoGain).connect(filter.frequency)
  lfo.start()

  source.connect(filter).connect(gain).connect(ctx.destination)
  source.start()

  store.musicSource = source

  return () => {
    source.stop()
    lfo.stop()
  }
}

function playWhiteNoise(store: TerminalStore) {
  const ctx = createAudioContext(store)
  if (!ctx) return

  const bufferSize = ctx.sampleRate * 2
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1
  }

  const source = ctx.createBufferSource()
  source.buffer = buffer
  source.loop = true

  const gain = ctx.createGain()
  gain.gain.value = 0.08

  source.connect(gain).connect(ctx.destination)
  source.start()

  store.musicSource = source

  return () => source.stop()
}

function playSynth(store: TerminalStore) {
  const ctx = createAudioContext(store)
  if (!ctx) return

  const osc = ctx.createOscillator()
  osc.type = 'sine'
  osc.frequency.value = 220

  const gain = ctx.createGain()
  gain.gain.value = 0.08

  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 600

  const lfo = ctx.createOscillator()
  const lfoGain = ctx.createGain()
  lfo.frequency.value = 4
  lfoGain.gain.value = 100
  lfo.connect(lfoGain).connect(osc.frequency)
  lfo.start()

  osc.connect(filter).connect(gain).connect(ctx.destination)
  osc.start()

  store.musicSource = osc

  return () => {
    osc.stop()
    lfo.stop()
  }
}

function stopMusic(store: TerminalStore) {
  try {
    store.musicSource?.stop()
  } catch { /* empty */ }
  store.musicSource = null
  store.audioContext?.close()
  store.audioContext = null
}

const players: Record<string, (store: TerminalStore) => (() => void) | undefined> = {
  lofi: playLofi,
  rain: playRain,
  ocean: playOcean,
  'white noise': playWhiteNoise,
  synth: playSynth,
  forest: playRain,
  cafe: playWhiteNoise,
}

export const musicCommand: Command = {
  name: 'music',
  description: 'Play ambient sounds using Web Audio',
  usage: `music [${sounds.join(' | ')}]`,
  category: 'utility',
  aliases: ['sound'],
  execute: (args, store) => {
    const sound = args.join(' ').toLowerCase().trim()

    // Stop current music
    stopMusic(store)

    if (!sound || sound === 'stop') {
      store.toggleMode('music')
      store.pushOutput(<span className="text-warning">🔇 Music stopped</span>)
      return
    }

    const player = players[sound]
    if (player) {
      player(store)
      store.toggleMode('music')
      store.pushOutput(
        <div className="animate-fadeIn">
          <span className="text-accent-secondary">🎵 Now playing: <span className="text-primary font-bold">{sound}</span></span>
          <div className="text-[10px] text-primary/30">Type <span className="text-accent">music stop</span> to end</div>
        </div>
      )
    } else {
      store.pushOutput(
        <div>
          <span className="text-warning">Available sounds: </span>
          <span className="text-primary">{sounds.join(', ')}</span>
        </div>
      )
    }
  },
}
