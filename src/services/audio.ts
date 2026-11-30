import { portfolio } from '../config/portfolio.config'
import { setUI } from '../state/uiStore'

/**
 * Tiny procedural ambient layer built with WebAudio oscillators.
 * No audio file, no autoplay: the graph is created on the first explicit
 * user gesture, and the page stays silent until then.
 */
let context: AudioContext | null = null
let master: GainNode | null = null
let enabled = false
let suspendTimer: number | null = null

function getAudioConstructor(): typeof AudioContext | null {
  if (typeof window === 'undefined') return null
  const legacy = (window as unknown as { webkitAudioContext?: typeof AudioContext })
    .webkitAudioContext
  return window.AudioContext ?? legacy ?? null
}

export function isAudioSupported(): boolean {
  return getAudioConstructor() !== null
}

function createNoiseBuffer(ctx: AudioContext): AudioBuffer {
  const length = Math.floor(ctx.sampleRate * 2)
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  let last = 0
  for (let i = 0; i < length; i += 1) {
    const white = Math.random() * 2 - 1
    last = (last + 0.02 * white) / 1.02
    data[i] = last * 3.2
  }
  return buffer
}

function buildGraph(ctx: AudioContext): void {
  master = ctx.createGain()
  master.gain.value = 0
  master.connect(ctx.destination)

  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 540
  filter.Q.value = 0.7
  filter.connect(master)

  const voices: Array<[number, number, OscillatorType, number]> = [
    [55, 0.5, 'sine', 0],
    [82.41, 0.22, 'sine', 3],
    [110, 0.14, 'triangle', -4],
    [164.81, 0.06, 'sine', 6],
  ]

  for (const [frequency, level, type, detune] of voices) {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = type
    osc.frequency.value = frequency
    osc.detune.value = detune
    gain.gain.value = level
    osc.connect(gain)
    gain.connect(filter)
    osc.start()
  }

  const lfo = ctx.createOscillator()
  const lfoDepth = ctx.createGain()
  lfo.type = 'sine'
  lfo.frequency.value = 0.055
  lfoDepth.gain.value = 190
  lfo.connect(lfoDepth)
  lfoDepth.connect(filter.frequency)
  lfo.start()

  const noise = ctx.createBufferSource()
  noise.buffer = createNoiseBuffer(ctx)
  noise.loop = true
  const noiseFilter = ctx.createBiquadFilter()
  noiseFilter.type = 'bandpass'
  noiseFilter.frequency.value = 1250
  noiseFilter.Q.value = 0.6
  const noiseGain = ctx.createGain()
  noiseGain.gain.value = 0.012
  noise.connect(noiseFilter)
  noiseFilter.connect(noiseGain)
  noiseGain.connect(master)
  noise.start()
}

export async function enableAudio(): Promise<void> {
  const AudioCtor = getAudioConstructor()
  if (!AudioCtor) return
  if (suspendTimer !== null) {
    window.clearTimeout(suspendTimer)
    suspendTimer = null
  }
  if (!context) {
    context = new AudioCtor()
    buildGraph(context)
  }
  try {
    await context.resume()
  } catch {
    return
  }
  if (!master) return
  const now = context.currentTime
  master.gain.cancelScheduledValues(now)
  master.gain.setValueAtTime(master.gain.value, now)
  master.gain.linearRampToValueAtTime(portfolio.audio.volume, now + 2.2)
  enabled = true
  setUI({ audioEnabled: true })
}

export function disableAudio(): void {
  enabled = false
  setUI({ audioEnabled: false })
  if (!context || !master) return
  const now = context.currentTime
  master.gain.cancelScheduledValues(now)
  master.gain.setValueAtTime(master.gain.value, now)
  master.gain.linearRampToValueAtTime(0, now + 0.55)
  if (suspendTimer !== null) window.clearTimeout(suspendTimer)
  suspendTimer = window.setTimeout(() => {
    suspendTimer = null
    if (!enabled) void context?.suspend()
  }, 900)
}

export async function toggleAudio(): Promise<void> {
  if (enabled) {
    disableAudio()
    return
  }
  await enableAudio()
}

/** Small interaction tick, only audible when the visitor opted in. */
export function playBlip(frequency = 780, duration = 0.08, level = 0.035): void {
  if (!enabled || !context) return
  const now = context.currentTime
  const osc = context.createOscillator()
  const gain = context.createGain()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(frequency, now)
  osc.frequency.exponentialRampToValueAtTime(frequency * 0.72, now + duration)
  gain.gain.setValueAtTime(0, now)
  gain.gain.linearRampToValueAtTime(level, now + 0.012)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)
  osc.connect(gain)
  gain.connect(context.destination)
  osc.start(now)
  osc.stop(now + duration + 0.02)
}
