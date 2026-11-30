import type {
  CameraStation,
  NavItem,
  SectionId,
  SocialLink,
} from '../types'

/**
 * Single source of truth for identity, copy and scene composition.
 * Editing this file changes the site without touching the 3D engine.
 */
export const portfolio = {
  name: 'Seydou Diakite',
  firstName: 'SEYDOU',
  lastName: 'DIAKITE',
  monogram: 'SD',
  role: 'Full-Stack Developer',
  roleLong: 'Full-Stack Developer | Web & Mobile Application Developer',
  baseline: 'Turning ideas into digital experiences.',
  location: 'Bamako, Mali',
  email: 'dktseydou@gmail.com',
  phone: '+223 83 38 20 44',
  phoneHref: '+22383382044',
  availability: 'Full-stack · Architecture · Interfaces',
  copyright: `© ${new Date().getFullYear()} Seydou Diakite`,

  /** Résumé. `href` is resolved against the build base path at render time. */
  cv: {
    href: 'cv/seydou-diakite-cv.pdf',
    fileName: 'Seydou-Diakite-CV.pdf',
    label: 'Download CV',
    meta: 'PDF',
  },

  seo: {
    title: 'Seydou Diakite | Full-Stack Developer.',
    description:
      'Full-Stack Developer specializing in modern web and mobile applications, software architecture and scalable digital solutions.',
    siteUrl: 'https://your-domain.example/',
  },

  description: [
    'I am a Full-Stack Developer passionate about designing and building modern digital solutions.',
    'I specialize in developing web and mobile applications, designing scalable backend architectures, and transforming business requirements into reliable software products.',
    'I enjoy working across the entire development lifecycle, from architecture and database design to frontend development, API integration and deployment.',
    'My goal is to build useful, scalable and maintainable digital experiences.',
  ],

  facts: [
    { label: 'Based in', value: 'Bamako, Mali' },
    { label: 'Building software', value: 'Since 2022' },
    { label: 'Languages', value: 'French · English · Bambara' },
  ],

  approach: [
    {
      index: '01',
      title: 'Architecture before code',
      text: 'I start with the data model, the boundaries of the system and the paths users will take. Clear structure keeps software calm as it grows.',
    },
    {
      index: '02',
      title: 'Built to evolve',
      text: 'Requirements move. I favour modular frontends, explicit APIs and clean separation so features can be added without rewriting the foundation.',
    },
    {
      index: '03',
      title: 'Details are the product',
      text: 'Performance, accessibility and interface craft are not polish added at the end. They are part of how the product is engineered.',
    },
  ],

  philosophy:
    'Good software is architecture you can feel — quiet, coherent and built to last.',

  socials: [
    {
      id: 'github',
      label: 'GitHub',
      href: '',
      hint: 'Profile URL to be published',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: '',
      hint: 'Profile URL to be published',
    },
    {
      id: 'email',
      label: 'Email',
      href: 'mailto:dktseydou@gmail.com',
      hint: 'Write directly',
    },
  ] satisfies SocialLink[],

  nav: [
    { id: 'about', label: 'About', index: '01' },
    { id: 'work', label: 'Work', index: '02' },
    { id: 'stack', label: 'Stack', index: '03' },
    { id: 'experience', label: 'Experience', index: '04' },
    { id: 'contact', label: 'Contact', index: '05' },
  ] satisfies NavItem[],

  sections: {
    hero: { index: '00', label: 'Introduction' },
    about: { index: '01', label: 'About' },
    work: { index: '02', label: 'Selected work' },
    stack: { index: '03', label: 'Technical stack' },
    experience: { index: '04', label: 'Experience' },
    contact: { index: '05', label: 'Contact' },
  } satisfies Record<SectionId, { index: string; label: string }>,

  sectionOrder: [
    'hero',
    'about',
    'work',
    'stack',
    'experience',
    'contact',
  ] satisfies SectionId[],

  /**
   * Camera keyframes. One station per narrative section, in scroll order.
   * Targets are offset to the right so the 3D composition breathes next to
   * the editorial column on desktop.
   */
  stations: [
    { position: [0, 2.7, 15.5], target: [1.7, 2.6, 0] },
    { position: [0, 2.4, -8], target: [2.4, 2.3, -26] },
    { position: [0, 2.55, -32], target: [1.8, 2.3, -51] },
    { position: [0, 2.7, -79], target: [2.4, 2.3, -96] },
    { position: [0, 2.9, -112], target: [2.5, 1.9, -131] },
    { position: [0, 2.3, -145], target: [0, 2.7, -166] },
  ] satisfies CameraStation[],

  audio: {
    enabledByDefault: false,
    volume: 0.16,
  },

  contact: {
    heading: "Have an idea? Let's build something meaningful.",
    note: 'This form opens your own email client. Nothing is stored or sent to a server.',
  },
}

export type PortfolioConfig = typeof portfolio
