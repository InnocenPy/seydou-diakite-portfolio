import type { SkillCategory } from '../types'

/** Skills exactly as provided — no proficiency levels or certifications. */
export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    index: '01',
    title: 'Frontend',
    blurb: 'Interfaces, state and component architecture.',
    items: ['Angular', 'React', 'HTML5', 'CSS3', 'JavaScript', 'TypeScript'],
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend',
    blurb: 'APIs, services and server-side business logic.',
    items: ['Node.js', 'NestJS', 'Java', 'Spring Boot'],
  },
  {
    id: 'mobile',
    index: '03',
    title: 'Mobile',
    blurb: 'Cross-platform applications for iOS and Android.',
    items: ['React Native', 'Flutter'],
  },
  {
    id: 'database',
    index: '04',
    title: 'Database',
    blurb: 'Relational modelling and data integrity.',
    items: ['PostgreSQL', 'MySQL'],
  },
  {
    id: 'devops',
    index: '05',
    title: 'DevOps',
    blurb: 'Reproducible environments and delivery.',
    items: ['Docker'],
  },
  {
    id: 'engineering',
    index: '06',
    title: 'Software engineering',
    blurb: 'The practices that keep a system maintainable.',
    items: [
      'Clean Architecture',
      'REST API',
      'JWT Authentication',
      'Database Design',
      'Full-Stack Development',
    ],
  },
]

export const allSkills = skillCategories.flatMap((category) => category.items)
