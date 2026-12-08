export type SoundName = 'click' | 'nav' | 'whoosh' | 'hover'

let audio: AudioContext | null = null
let enabled = false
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

export function setSoundEnabled(next: boolean) {
  enabled = next
  if (next) {
    audio ??= new AudioContext()
    void audio.resume()
    playSound('click')
  }
  listeners.forEach((listener) => listener())
}

function tone(ctx: AudioContext, from: number, to: number, duration: number, type: OscillatorType, peak: number) {
  const now = ctx.currentTime
  const oscillator = ctx.createOscillator()
  const gain = ctx.createGain()
  oscillator.type = type
  oscillator.frequency.setValueAtTime(from, now)
  oscillator.frequency.exponentialRampToValueAtTime(to, now + duration)
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(peak, now + 0.008)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)
  oscillator.connect(gain).connect(ctx.destination)
  oscillator.start(now)
  oscillator.stop(now + duration + 0.02)
}

function whoosh(ctx: AudioContext) {
  const duration = 0.34
  const now = ctx.currentTime
  const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * duration), ctx.sampleRate)
  const samples = buffer.getChannelData(0)
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1

  const source = ctx.createBufferSource()
  source.buffer = buffer
  const filter = ctx.createBiquadFilter()
  filter.type = 'bandpass'
  filter.Q.value = 0.9
  filter.frequency.setValueAtTime(260, now)
  filter.frequency.exponentialRampToValueAtTime(2200, now + duration)
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(0.05, now + duration * 0.45)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)
  source.connect(filter).connect(gain).connect(ctx.destination)
  source.start(now)
}

export function playSound(name: SoundName) {
  if (!enabled || !audio) return
  if (name === 'click') tone(audio, 620, 380, 0.07, 'sine', 0.06)
  else if (name === 'nav') tone(audio, 480, 720, 0.09, 'triangle', 0.04)
  else if (name === 'hover') tone(audio, 920, 1040, 0.05, 'sine', 0.025)
  else whoosh(audio)
}
