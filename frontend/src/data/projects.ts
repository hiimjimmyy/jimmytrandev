export type MediaType = 'image' | 'video' | 'gif'

export interface ProjectMedia {
  type: MediaType
  src: string
  alt: string
  poster?: string
}

export interface ProjectLink {
  label: string
  href: string
}

export interface Project {
  slug: string
  title: string
  summary: string
  problem: string
  solution: string
  tech: string[]
  media: ProjectMedia[]
  links: ProjectLink[]
}

export const projects: Project[] = [
  {
    slug: 'nebula-control-room',
    title: 'Lorem Control Nexus',
    summary:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore.',
    problem:
      'Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae curabitur non leo.',
    solution:
      'Praesent hendrerit, arcu nec vehicula egestas, ipsum mauris dictum augue, vitae pulvinar lorem arcu eu erat.',
    tech: ['LoremScript', 'Ipsum Canvas', 'Dolor Mesh', 'Sit APIs', 'Amet Render'],
    media: [
      {
        type: 'video',
        src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
        alt: 'Lorem ipsum video placeholder art',
      },
    ],
    links: [
      { label: 'Lorem', href: 'https://example.com/nebula' },
      { label: 'Ipsum', href: 'https://github.com/username/nebula' },
    ],
  },
  {
    slug: 'atlas-robotics',
    title: 'Ipsum Robotics Console',
    summary:
      'Integer in orci at nisl hendrerit aliquet. Maecenas fermentum tortor id mi condimentum pretium ut sed est.',
    problem:
      'Donec ac lacus tempor, ultrices metus sed, tincidunt ligula. Fusce sollicitudin arcu sed arcu varius convallis.',
    solution:
      'Aenean sed augue porttitor, accumsan sem vitae, gravida eros. Nulla facilisi donec sodales imperdiet viverra.',
    tech: ['Consectetur', 'Adipiscing', 'ElitStack', 'TemporUI'],
    media: [
      {
        type: 'gif',
        src: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExYzUybTcxM2VpcHZuN2cxZ2JqdnE0dzk3eXQ1MGFicDk2Mzd2bnM4YiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/V4NSR1NG2p0KeJJyr5/giphy.gif',
        alt: 'Looping lorem ipsum animation',
      },
    ],
    links: [{ label: 'Dolor', href: 'https://github.com/username/atlas-console' }],
  },
  {
    slug: 'pulse-biofeedback',
    title: 'Dolor Feedback Studio',
    summary:
      'Suspendisse posuere, nibh id facilisis bibendum, velit diam tempus ex, sagittis pellentesque risus dui non quam.',
    problem:
      'Phasellus varius magna sit amet finibus volutpat. Nullam dignissim risus et ipsum euismod, non tincidunt augue fermentum.',
    solution:
      'Nam gravida, justo ac mattis malesuada, eros dolor rhoncus eros, ut facilisis mi lorem in nisl. Integer commodo.',
    tech: ['SitStack', 'Amet Bluetooth', 'Magna Build', 'Aliquam Motion'],
    media: [],
    links: [
      { label: 'Lorem demo', href: 'https://example.com/pulse-demo' },
      { label: 'Ipsum notes', href: 'https://example.com/pulse-notes' },
    ],
  },
]
