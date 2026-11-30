import type { Project } from '../types'

/**
 * Selected projects — fully data driven.
 *
 * Adding a project is enough: the 3D gallery derives its arc, the DOM cards,
 * the detail dialog and the canvas texture from this array. No engine change
 * is required. Descriptions stay strictly within the available professional
 * information: no metrics, deployments or external URLs are invented.
 */
export const projects: Project[] = [
  {
    id: 'flex-audit',
    index: '01',
    title: 'FLEX-AUDIT',
    category: 'Enterprise Software / Accounting',
    summary: 'Accounting audit missions, organized end to end.',
    description:
      'A professional accounting audit management platform designed to organize audit missions, manage accounting information and facilitate financial control operations.',
    technologies: ['Angular', 'NestJS', 'TypeScript', 'PostgreSQL'],
    motif: 'ledger',
    accent: '#00D4FF',
    link: null,
  },
  {
    id: 'base-oise',
    index: '02',
    title: 'BASE-OISE',
    category: 'Government / Public Administration',
    summary: 'Territorial administration, digitized and tracked.',
    description:
      'A digital management solution developed for public administration, designed to facilitate the management and monitoring of territorial communities in Mali.',
    technologies: [],
    motif: 'map',
    accent: '#00D4FF',
    link: null,
  },
  {
    id: 'gtp',
    index: '03',
    title: 'GTP',
    category: 'Business Management / Time Tracking',
    summary: 'Working time and activity, under control.',
    description:
      'An application designed to manage and monitor working time, employee activities and operational tracking.',
    technologies: [],
    motif: 'clock',
    accent: '#00D4FF',
    link: null,
  },
  {
    id: 'diakite-service',
    index: '04',
    title: 'DIAKITE SERVICE',
    category: 'Real Estate Management',
    summary: 'Real-estate operations, brought online.',
    description:
      'A property management application developed to digitalize the management of real estate activities.',
    technologies: ['Angular', 'Spring Boot'],
    motif: 'building',
    accent: '#00D4FF',
    link: null,
  },
  {
    id: 'diak-shop',
    index: '05',
    title: 'DIAK-SHOP',
    category: 'E-commerce',
    summary: 'A digital storefront for everyday shopping.',
    description:
      'An e-commerce application developed to facilitate online product discovery and digital shopping experiences.',
    technologies: ['JavaScript', 'Node.js'],
    motif: 'shop',
    accent: '#00D4FF',
    link: null,
  },
  {
    id: 'beka-bara',
    index: '06',
    title: 'BEKA-BARA',
    category: 'Mobile Application / Service Marketplace',
    summary: 'Local services, matched by proximity.',
    description:
      'A mobile platform designed to connect customers with nearby service providers such as plumbers, electricians and other local professionals. The platform focuses on geolocation, service discovery and booking.',
    technologies: ['React Native', 'NestJS', 'PostgreSQL', 'PostGIS'],
    motif: 'network',
    accent: '#00D4FF',
    link: null,
  },
]

export const projectById = (id: string | null): Project | undefined =>
  id ? projects.find((project) => project.id === id) : undefined
