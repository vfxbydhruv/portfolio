import type { ReactNode, SVGProps } from 'react'
import type { ClientIconName, ProjectArtName, ServiceIconName, StatIconName } from '@/lib/site'

type SvgProps = SVGProps<SVGSVGElement>

export function Monogram({ outline = false, ...props }: SvgProps & { outline?: boolean }) {
  return (
    <svg viewBox="0 0 76 40" fill="none" aria-hidden="true" {...props}>
      {outline ? (
        <>
          <path data-loader-draw d="M3 3h11a17 17 0 0 1 0 34H3z" stroke="currentColor" strokeWidth="2" />
          <path data-loader-draw d="M37 3h11a17 17 0 0 1 0 34H37z" stroke="currentColor" strokeWidth="2" />
          <rect x="68" y="30" width="7" height="7" fill="currentColor" />
        </>
      ) : (
        <>
          <path
            fillRule="evenodd"
            d="M2 2h12a18 18 0 0 1 0 36H2zM11 11v18h3a9 9 0 0 0 0-18z"
            fill="currentColor"
          />
          <path
            fillRule="evenodd"
            d="M36 2h12a18 18 0 0 1 0 36H36zM45 11v18h3a9 9 0 0 0 0-18z"
            fill="currentColor"
          />
          <rect x="68" y="30" width="8" height="8" fill="currentColor" />
        </>
      )}
    </svg>
  )
}

export function ArrowUpRight(props: SvgProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path d="M4 12 12 4M5.5 4H12v6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  )
}

export function ArrowUp(props: SvgProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  )
}

export function Diamond(props: SvgProps) {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true" {...props}>
      <path d="M6 0l6 6-6 6-6-6z" fill="currentColor" />
    </svg>
  )
}

export function PlayGlyph(props: SvgProps) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" {...props}>
      <path d="M5 3l8 5-8 5z" fill="currentColor" />
    </svg>
  )
}

export function Starburst({ rays = 24, ...props }: SvgProps & { rays?: number }) {
  const lines = Array.from({ length: rays }, (_, index) => {
    const angle = (index / rays) * Math.PI * 2
    const inner = index % 2 === 0 ? 10 : 22
    return {
      x1: (50 + Math.cos(angle) * inner).toFixed(2),
      y1: (50 + Math.sin(angle) * inner).toFixed(2),
      x2: (50 + Math.cos(angle) * 49).toFixed(2),
      y2: (50 + Math.sin(angle) * 49).toFixed(2),
    }
  })
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" {...props}>
      {lines.map((line, index) => (
        <line key={index} {...line} stroke="currentColor" strokeWidth="0.6" />
      ))}
    </svg>
  )
}

const iconBase = {
  viewBox: '0 0 48 48',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  'aria-hidden': true,
} as const

const serviceIcons: Record<ServiceIconName, ReactNode> = {
  editing: (
    <>
      <rect x="4" y="15" width="16" height="8" />
      <rect x="26" y="15" width="18" height="8" />
      <rect x="4" y="27" width="26" height="8" />
      <rect x="36" y="27" width="8" height="8" />
      <path d="M23 10v31" />
      <path d="M19.5 6h7L23 11z" fill="currentColor" />
    </>
  ),
  motion: (
    <>
      <path d="M6 38C14 8 30 44 42 10" />
      <path d="M6 38 15 14M42 10 33 34" strokeDasharray="2 3" />
      <circle cx="15" cy="14" r="2.5" />
      <circle cx="33" cy="34" r="2.5" />
      <path d="M6 33.5l4.5 4.5L6 42.5 1.5 38zM42 5.5l4.5 4.5-4.5 4.5-4.5-4.5z" fill="currentColor" />
    </>
  ),
  color: (
    <>
      <circle cx="24" cy="17" r="11" />
      <circle cx="16.5" cy="30" r="11" />
      <circle cx="31.5" cy="30" r="11" />
    </>
  ),
  reels: (
    <>
      <rect x="13" y="4" width="22" height="40" rx="3" />
      <path d="M21 18l9 6-9 6z" fill="currentColor" />
      <path d="M20 39h8" />
    </>
  ),
  promo: (
    <>
      <path d="M6 20v8h7l13 9V11l-13 9z" />
      <path d="M13 28l2 10h5l-2-7" />
      <path d="M32 18a8 8 0 0 1 0 12M36.5 13a15 15 0 0 1 0 22" />
    </>
  ),
  explainer: (
    <>
      <rect x="5" y="8" width="38" height="25" />
      <path d="M24 33v8M15 41h18" />
      <path d="M11 16h12M11 22h8" />
      <circle cx="33" cy="20" r="5.5" />
      <path d="M31.5 17.5l4 2.5-4 2.5z" fill="currentColor" />
    </>
  ),
  typography: (
    <>
      <path d="M19 37 28 11l9 26M22.5 28h11" />
      <path d="M4 16h9M2 24h11M4 32h9" />
      <path d="M43 20.5l3.5 3.5-3.5 3.5-3.5-3.5z" fill="currentColor" />
    </>
  ),
}

export function ServiceIcon({ name, ...props }: SvgProps & { name: ServiceIconName }) {
  return (
    <svg {...iconBase} {...props}>
      {serviceIcons[name]}
    </svg>
  )
}

const clientIcons: Record<ClientIconName, ReactNode> = {
  creators: (
    <>
      <circle cx="24" cy="19" r="14" />
      <rect x="19" y="10" width="10" height="18" rx="1.5" />
      <path d="M24 33v10M15 43h18" />
    </>
  ),
  youtubers: (
    <>
      <rect x="5" y="11" width="38" height="26" rx="8" />
      <path d="M20 18l10 6-10 6z" fill="currentColor" />
    </>
  ),
  agencies: (
    <>
      <rect x="5" y="19" width="22" height="22" />
      <circle cx="30" cy="18" r="12" />
      <path d="M36 32.5l4.5 4.5-4.5 4.5-4.5-4.5z" fill="currentColor" />
    </>
  ),
  international: (
    <>
      <circle cx="24" cy="24" r="18" />
      <ellipse cx="24" cy="24" rx="8" ry="18" />
      <path d="M6 24h36M9.5 14h29M9.5 34h29" />
    </>
  ),
  brands: (
    <>
      <path d="M8 20v21h32V20" />
      <path d="M8 8h32l4 12H4z" />
      <path d="M16 8l-2 12M24 8v12M32 8l2 12" />
      <rect x="20" y="29" width="8" height="12" />
    </>
  ),
  realestate: (
    <>
      <path d="M3 42h42" />
      <path d="M7 42V19l11-9 11 9v23" />
      <path d="M29 42V7h12v35" />
      <rect x="15" y="31" width="6" height="11" />
      <path d="M33 13h4M33 20h4M33 27h4M33 34h4" />
    </>
  ),
}

export function ClientIcon({ name, ...props }: SvgProps & { name: ClientIconName }) {
  return (
    <svg {...iconBase} {...props}>
      {clientIcons[name]}
    </svg>
  )
}

const statIcons: Record<StatIconName, ReactNode> = {
  videos: (
    <>
      <rect x="5" y="9" width="38" height="30" />
      <path d="M12 9v30M36 9v30M5 17h7M5 24h7M5 31h7M36 17h7M36 24h7M36 31h7" />
      <path d="M21 18.5l8 5.5-8 5.5z" fill="currentColor" />
    </>
  ),
  clients: (
    <>
      <circle cx="17.5" cy="24" r="12.5" />
      <circle cx="30.5" cy="24" r="12.5" />
    </>
  ),
  since: (
    <>
      <path d="M3 24h42" />
      <path d="M9 20v8M39 20v8" />
      <path d="M24 15l9 9-9 9-9-9z" />
      <path d="M24 20.5l3.5 3.5-3.5 3.5-3.5-3.5z" fill="currentColor" />
    </>
  ),
}

export function StatIcon({ name, ...props }: SvgProps & { name: StatIconName }) {
  return (
    <svg {...iconBase} {...props}>
      {statIcons[name]}
    </svg>
  )
}

const waveform = [14, 30, 22, 46, 34, 60, 26, 48, 70, 38, 54, 24, 42, 30, 18]

const projectArt: Record<ProjectArtName, ReactNode> = {
  reel: (
    <>
      <rect x="22" y="40" width="136" height="240" strokeOpacity="0.35" />
      <rect x="40" y="72" width="100" height="176" strokeOpacity="0.2" />
      {waveform.map((height, index) => (
        <line
          key={index}
          x1={34 + index * 8}
          x2={34 + index * 8}
          y1={160 - height / 2}
          y2={160 + height / 2}
          strokeWidth="2"
        />
      ))}
    </>
  ),
  documentary: (
    <>
      <circle cx="90" cy="150" r="78" strokeOpacity="0.25" />
      <circle cx="90" cy="150" r="56" strokeOpacity="0.45" />
      <circle cx="90" cy="150" r="34" />
      <path d="M0 150h180" strokeOpacity="0.3" />
      <path d="M40 262h100M56 274h68" strokeWidth="2" />
    </>
  ),
  split: (
    <>
      <path d="M90 20v280" strokeWidth="1.5" />
      <path
        d="M10 80 70 20M10 120 80 50M10 160 80 90M10 200 80 130M10 240 80 170M10 280 80 210M30 300 80 250"
        strokeOpacity="0.4"
      />
      <rect x="104" y="60" width="60" height="200" strokeOpacity="0.5" />
      <path d="M83 160l7-7 7 7-7 7z" fill="currentColor" />
    </>
  ),
  type: (
    <>
      <path d="M20 240C50 90 120 250 160 80" />
      <path d="M20 240 46 150M160 80 134 170" strokeDasharray="2 4" strokeOpacity="0.6" />
      <circle cx="46" cy="150" r="3" />
      <circle cx="134" cy="170" r="3" />
      <path d="M20 233l7 7-7 7-7-7zM160 73l7 7-7 7-7-7z" fill="currentColor" />
      <path d="M62 196 90 112l28 84M72 168h36" strokeWidth="3" />
    </>
  ),
}

export function ProjectArt({ name, ...props }: SvgProps & { name: ProjectArtName }) {
  return (
    <svg
      viewBox="0 0 180 320"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
      {...props}
    >
      {projectArt[name]}
    </svg>
  )
}
