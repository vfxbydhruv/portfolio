'use client'

import { useSyncExternalStore } from 'react'
import { setSoundEnabled, soundStore } from '@/lib/sound'
import { cn } from '@/lib/utils'

const restingHeights = ['40%', '75%', '55%', '30%']

export function SoundToggle({ className }: { className?: string }) {
  const enabled = useSyncExternalStore(
    soundStore.subscribe,
    soundStore.getSnapshot,
    soundStore.getServerSnapshot,
  )

  return (
    <button
      type="button"
      data-sound="none"
      aria-pressed={enabled}
      onClick={() => setSoundEnabled(!enabled)}
      className={cn(
        'flex h-10 items-center gap-2.5 rounded-full border border-content/20 px-3.5 text-xs font-medium uppercase tracking-[0.16em] transition-colors duration-300 hover:bg-content/10',
        className,
      )}
    >
      <span aria-hidden="true" className={cn('flex h-3 items-end gap-0.5', !enabled && 'opacity-50')}>
        {restingHeights.map((height, index) => (
          <span
            key={index}
            className={cn('w-0.5 origin-bottom bg-content', enabled && 'animate-equalize')}
            style={{ height: enabled ? '100%' : height, animationDelay: `${index * 0.14}s` }}
          />
        ))}
      </span>
      <span>Sound {enabled ? 'on' : 'off'}</span>
    </button>
  )
}
