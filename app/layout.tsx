import type { Metadata, Viewport } from 'next'
import { Archivo_Black, Space_Grotesk } from 'next/font/google'
import './globals.css'

const archivoBlack = Archivo_Black({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-archivo-black',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const basePath = process.env.NEXT_PUBLIC_BASE_PATH
const siteUrl = new URL(`${basePath}/`, 'https://vfxbydhruv.github.io')
const previewImage = new URL('images/dhruv-og.jpg', siteUrl)

const title = 'Dhruv Dubey | Video Editor & Motion Graphics Artist'
const description =
  'Dhruv Dubey is an independent video editor and motion graphics artist specializing in cinematic editing, visual storytelling, motion graphics, short-form content, and brand videos.'
const portraitAlt = 'Portrait of Dhruv Dubey, video editor and motion graphics artist'

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title,
  description,
  keywords: [
    'Dhruv Dubey',
    'Video Editor',
    'Motion Graphics Artist',
    'After Effects Editor',
    'DaVinci Resolve Editor',
    'Freelance Video Editor',
    'Documentary Editing',
    'Instagram Reels Editor',
    'Indian Video Editor',
  ],
  authors: [{ name: 'Dhruv Dubey' }],
  creator: 'Dhruv Dubey',
  generator: 'v0.app',
  openGraph: {
    type: 'website',
    title,
    description,
    siteName: 'Dhruv Dubey',
    images: [{ url: previewImage, width: 1200, height: 1200, alt: portraitAlt }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [{ url: previewImage, alt: portraitAlt }],
  },
  icons: {
    icon: [{ url: `${basePath}/icon.svg`, type: 'image/svg+xml' }],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'dark',
  themeColor: '#282B4A',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${archivoBlack.variable} ${spaceGrotesk.variable} bg-background`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
