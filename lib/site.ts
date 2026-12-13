export const site = {
  name: 'Dhruv Dubey',
  role: 'Video Editor & Motion Graphics Artist',
  email: 'vfxbydhruv@gmail.com',
  phoneDisplay: '+91 7275600222',
  phoneHref: 'tel:+917275600222',
  whatsapp: 'https://wa.me/917275600222',
  instagram: 'https://www.instagram.com/thedhruvdubey/',
  portfolio: 'https://dhruvdubey.my.canva.site/',
} as const

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
] as const

export const marqueeItems = [
  'Video Editing',
  'Motion Graphics',
  'Color Grading',
  'Short-form Content',
  'Brand Videos',
  'Typography Animation',
] as const

export const approach = ['Storytelling', 'Emotion', 'Timing', 'Visual clarity', 'Audience retention'] as const

export type StatIconName = 'videos' | 'clients' | 'since'

export const stats: ReadonlyArray<{
  value: number
  from: number
  suffix: string
  label: string
  icon: StatIconName
}> = [
  { value: 500, from: 0, suffix: '+', label: 'Videos Edited', icon: 'videos' },
  { value: 15, from: 0, suffix: '+', label: 'Clients Served', icon: 'clients' },
  { value: 2023, from: 2000, suffix: '', label: 'Editing Since', icon: 'since' },
]

export const tools = [
  {
    id: 'after-effects',
    name: 'Adobe After Effects',
    role: 'Motion & VFX',
    capabilities: [
      'Motion Graphics',
      'Visual Effects',
      'Typography Animation',
      'Compositing',
      'Dynamic Transitions',
    ],
  },
  {
    id: 'davinci-resolve',
    name: 'DaVinci Resolve',
    role: 'Edit & Grade',
    capabilities: [
      'Professional Video Editing',
      'Cinematic Color Grading',
      'Visual Storytelling',
      'Post-production',
    ],
  },
] as const

export type ServiceIconName =
  | 'editing'
  | 'motion'
  | 'color'
  | 'reels'
  | 'promo'
  | 'explainer'
  | 'typography'

export const services: ReadonlyArray<{
  title: string
  description: string
  icon: ServiceIconName
  span: string
}> = [
  {
    title: 'Professional Video Editing',
    description:
      'Clean cuts, tight pacing, and structured storytelling that keep viewers watching from the first frame to the last.',
    icon: 'editing',
    span: 'lg:col-span-3',
  },
  {
    title: 'Motion Graphics & VFX',
    description:
      'Animated graphics, compositing, and visual effects that add energy and clarity to every scene.',
    icon: 'motion',
    span: 'lg:col-span-3',
  },
  {
    title: 'Cinematic Color Grading',
    description: 'Tone, mood, and contrast shaped in DaVinci Resolve for a consistent cinematic look.',
    icon: 'color',
    span: 'lg:col-span-2',
  },
  {
    title: 'Instagram Reels & Short-form Content',
    description: 'Hook-first vertical edits built around retention, rhythm, and replay value.',
    icon: 'reels',
    span: 'lg:col-span-2',
  },
  {
    title: 'Business & Brand Promo Videos',
    description: 'Promotional videos that present products, services, and brands with clarity and polish.',
    icon: 'promo',
    span: 'lg:col-span-2',
  },
  {
    title: 'Explainer Videos',
    description: 'Complex ideas made simple through structured visuals, motion, and on-screen text.',
    icon: 'explainer',
    span: 'lg:col-span-3',
  },
  {
    title: 'Dynamic Transitions & Typography Animation',
    description:
      'Seamless transitions and kinetic type that give each edit its own pace and personality.',
    icon: 'typography',
    span: 'md:col-span-2 lg:col-span-3',
  },
]

export type ProjectArtName = 'reel' | 'documentary' | 'split' | 'type'

export const projects: ReadonlyArray<{
  title: string
  category: string
  client: string
  contribution: string
  software: string
  href: string
  art: ProjectArtName
  video?: string
  thumbnail?: string
  aspect?: 'vertical' | 'horizontal' | 'square'
}> = [
  {
    title: 'Vishal Dhakate',
    category: 'Client Project / Instagram Reel',
    client: 'Vishal Dhakate',
    contribution: 'Video Editing',
    software: 'Adobe After Effects',
    href: 'https://www.instagram.com/reel/DYl20fkNyQ1/',
    art: 'reel',
    thumbnail: 'https://files.catbox.moe/9qxczk.jpg',
    video: 'https://files.catbox.moe/iryy5r.mp4',
  },
  {
    title: 'Documentary Visual Storytelling',
    category: 'Nitish Rajpute-inspired Documentary Edit',
    client: 'Personal Project',
    contribution: 'Video Editing',
    software: 'Adobe After Effects',
    href: 'https://www.instagram.com/reel/DbR-u0TJq_p/',
    art: 'documentary',
    video: 'https://files.catbox.moe/17gz5s.mp4',
    thumbnail: 'https://files.catbox.moe/ita4v6.png',
  },
  {
    title: 'Mehak Marketing',
    category: 'Instagram Reel / Before & After',
    client: 'Mehak Marketing',
    contribution: 'Video Editing',
    software: 'Adobe After Effects',
    href: 'https://www.instagram.com/reel/DbuoFhfT61p/',
    art: 'split',
    video: 'https://files.catbox.moe/ezt554.mp4',
    thumbnail: 'https://files.catbox.moe/qrbsoj.png',
  },
  {
    title: 'Motion Graphics & Typography',
    category: 'Motion Graphics / VFX',
    client: 'Personal Project',
    contribution: 'Video Editing',
    software: 'Adobe After Effects',
    href: 'https://www.instagram.com/reel/DXzT_V8Njuz/',
    art: 'type',
    video: 'https://files.catbox.moe/glhsrh.mp4',
    thumbnail: 'https://files.catbox.moe/1wi4sp.png',
    aspect: 'square',
  },
]

export const processSteps = [
  {
    title: 'Discover',
    description: "Understand the client's vision, goals, audience, and creative direction.",
  },
  {
    title: 'Plan',
    description: 'Develop the storytelling structure, visual references, and editing approach.',
  },
  {
    title: 'Create',
    description: 'Edit footage, design motion graphics, and build the visual experience.',
  },
  {
    title: 'Refine',
    description: 'Improve pacing, colour, transitions, sound, and visual consistency.',
  },
  {
    title: 'Deliver',
    description: 'Export and deliver the final project according to the agreed requirements.',
  },
] as const

export type ClientIconName = 'creators' | 'youtubers' | 'agencies' | 'international' | 'brands' | 'realestate'

export const clientTypes: ReadonlyArray<{ title: string; icon: ClientIconName }> = [
  { title: 'Content Creators', icon: 'creators' },
  { title: 'YouTubers', icon: 'youtubers' },
  { title: 'Creative Agencies', icon: 'agencies' },
  { title: 'International Clients', icon: 'international' },
  { title: 'Businesses & Brands', icon: 'brands' },
  { title: 'Real Estate Brands', icon: 'realestate' },
]

export const projectTypes = [
  ...services.map((service) => service.title),
  'Something else',
] as const
