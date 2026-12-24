/**
 * Professional experience. Employer projects are described at a high level only —
 * no confidential details, client data or internal code.
 */

export interface ExperienceProject {
  name: string
  type: string
  summary: string
  contributions: string[]
  technologies: string[]
}

export interface Experience {
  company: string
  website: string
  role: string
  period: string
  location: string
  summary: string
  projects: ExperienceProject[]
}

export const experience: Experience[] = [
  {
    company: 'Pirimid Fintech',
    website: 'https://pirimidtech.com/',
    role: 'Software Engineer Development',
    period: 'About 1 year',
    location: 'India',
    summary:
      'Building fintech products across mobile, web and backend — working on personal finance management and payments applications with a focus on reliability, data integration and clean user experiences.',
    projects: [
      {
        name: 'Financial Freedom',
        type: 'Personal Finance Management',
        summary: 'A personal finance management application built for the Saudi Arabian market.',
        contributions: ['Feature development for a market-specific personal finance product'],
        technologies: [],
      },
      {
        name: 'Rediff Pay',
        type: 'Fintech · Payments',
        summary: 'A fintech application spanning mobile, web and backend.',
        contributions: [
          'Mobile development with Flutter and Dart',
          'Web development with React and TypeScript',
          'Backend development with Java and Spring Boot',
        ],
        technologies: ['Flutter', 'Dart', 'React', 'TypeScript', 'Java', 'Spring Boot'],
      },
      {
        name: 'Zenith',
        type: 'Personal Finance Management',
        summary: 'A personal finance management application with financial data integrations.',
        contributions: [
          'Backend development',
          'Caching layers',
          'React and TypeScript frontend development',
          'Setu Account Aggregator integration',
          'Financial data integrations',
        ],
        technologies: ['Java', 'Spring Boot', 'React', 'TypeScript', 'Setu AA'],
      },
    ],
  },
]
