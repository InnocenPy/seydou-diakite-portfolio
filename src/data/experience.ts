import type { EducationEntry, ExperienceEntry } from '../types'

export const experience: ExperienceEntry[] = [
  {
    id: 'sitan',
    company: 'SITAN INFORMATIQUE',
    role: 'Web and Mobile Application Developer',
    period: '2024 — Present',
    description:
      'Web and mobile application development, from interface implementation to API integration.',
    current: true,
    track: 'software',
  },
  {
    id: 'agetic',
    company: 'AGETIC',
    role: 'Application Developer',
    period: '2023',
    description: 'Development of web and mobile applications.',
    current: false,
    track: 'software',
  },
  {
    id: 'kintech',
    company: 'KINTECH',
    role: 'Full-Stack Developer',
    period: '2022 — 2023',
    description:
      'Business management applications, mobile applications and dynamic websites.',
    current: false,
    track: 'software',
  },
  {
    id: 'ecmbtp',
    company: 'ECMBTP',
    role: 'Accounting Assistant',
    period: '2016 — 2018',
    description: 'Accounting support within a metal construction company.',
    current: false,
    track: 'finance',
  },
  {
    id: 'budget-kayes',
    company: 'BUDGET DE KAYES',
    role: 'Accounting Intern',
    period: '2015 — 2016',
    description: 'Payroll calculations and account recording.',
    current: false,
    track: 'finance',
  },
]

export const education: EducationEntry[] = [
  {
    id: 'intec-l3',
    school: 'INTEC SUP',
    program: 'Licence 3',
    period: '2020 — 2023',
  },
  {
    id: 'intec-l2',
    school: 'INTEC SUP',
    program: 'Licence 2',
    period: '2020 — 2022',
  },
  {
    id: 'iug-l1',
    school: 'IUG — Institut Universitaire de Gestion',
    program: 'Licence 1',
    period: '2019 — 2021',
  },
  {
    id: 'ifpt',
    school: 'IFPT — Institut de Formation Professionnelle Tertiaire',
    program: 'BT2',
    period: '2012 — 2017',
  },
  {
    id: 'odc',
    school: 'Orange Digital Center',
    program: 'Formation Spring',
    period: '2023',
  },
]
