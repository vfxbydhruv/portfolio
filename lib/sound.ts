export type SoundName = 'click' | 'tick' | 'gear' | 'whoosh' | 'hover'

let audio: AudioContext | null = null
let output: GainNode | null = null
let noise: AudioBuffer | null = null
let enabled = false
const preferenceKey = 'portfolio-sound'
const listeners = new Set<() => void>()

export const soundStore = {
  subscribe(listener: () => void) {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  },
  getSnapshot: () => enabled,
  getServerSnapshot: () => false,
}

function updatePreference(next: boolean) {
  enabled = next
  if (output) output.gain.value = Number(next)
  listeners.forEach((listener) => listener())
}

export function restoreSoundPreference() {
  try {
    updatePreference(window.localStorage.getItem(preferenceKey) === 'on')
  } catch {
    // Storage can be unavailable in restricted browsing contexts.
  }
}

export async function unlockSound() {
  if (!enabled) return
  try {
    if (!audio) {
      const Audio = window.AudioContext ??
        (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!Audio) return
      audio = new Audio()
      output = audio.createGain()
      output.connect(audio.destination)
    }
    if (audio.state !== 'running') await audio.resume()
  } catch {
    // Retry on the next gesture if the browser blocks or interrupts audio.
  }
}

export function setSoundEnabled(next: boolean) {
  updatePreference(next)
  try {
    window.localStorage.setItem(preferenceKey, next ? 'on' : 'off')
  } catch {
    // Keep the toggle usable for this visit without storage.
  }
  if (next) playClick()
}

export function playClick() {
  if (audio?.state === 'running') playSound('click')
  else void unlockSound().then(() => playSound('click'))
}

function tone(
  ctx: AudioContext,
  output: GainNode,
  from: number,
  to: number,
  duration: number,
  type: OscillatorType,
  peak: number,
  delay = 0,
) {
  const now = ctx.currentTime + delay
  const oscillator = ctx.createOscillator()
  const gain = ctx.createGain()
  oscillator.type = type
  oscillator.frequency.setValueAtTime(from, now)
  oscillator.frequency.exponentialRampToValueAtTime(to, now + duration)
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(peak, now + 0.008)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)
  oscillator.connect(gain).connect(output)
  oscillator.start(now)
  oscillator.stop(now + duration + 0.02)
}

function whoosh(ctx: AudioContext, output: GainNode) {
  const duration = 0.34
  const now = ctx.currentTime
  if (!noise) {
    noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * duration), ctx.sampleRate)
    const samples = noise.getChannelData(0)
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1
  }

  const source = ctx.createBufferSource()
  source.buffer = noise
  const filter = ctx.createBiquadFilter()
  filter.type = 'bandpass'
  filter.Q.value = 0.9
  filter.frequency.setValueAtTime(260, now)
  filter.frequency.exponentialRampToValueAtTime(2200, now + duration)
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(0.033, now + duration * 0.45)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)
  source.connect(filter).connect(gain).connect(output)
  source.start(now)
}

export function playSound(name: SoundName) {
  if (!enabled || !output || audio?.state !== 'running') return false
  if (name === 'click') tone(audio, output, 620, 380, 0.055, 'sine', 0.04)
  else if (name === 'tick') tone(audio, output, 1250, 850, 0.029, 'triangle', 0.015)
  else if (name === 'gear') {
    tone(audio, output, 245, 120, 0.026, 'square', 0.008)
    tone(audio, output, 180, 90, 0.032, 'square', 0.006, 0.022)
  } else if (name === 'hover') tone(audio, output, 920, 1040, 0.05, 'sine', 0.025)
  else whoosh(audio, output)
  return true
}
