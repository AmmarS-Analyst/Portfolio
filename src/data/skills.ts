export interface SkillGroup {
  category: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Frontend',
    skills: [
      'HTML5',
      'CSS',
      'Tailwind CSS',
      'JavaScript',
      'TypeScript',
      'React.js',
      'Next.js',
      'Vite',
      'WordPress',
      'Cornerstone',
    ],
  },
  {
    category: 'Backend',
    skills: [
      'Node.js',
      'Express.js',
      'Python',
      'Flask',
      'PHP',
      'Laravel',
      'PostgreSQL',
      'MongoDB',
      'Supabase',
      'Rust',
    ],
  },
  {
    category: 'Data & Analytics',
    skills: [
      'Python',
      'SQL',
      'Power BI',
      'DAX',
      'M Code',
      'Data Pipelines',
      'Microsoft Excel',
      'R',
      'Data Visualization',
    ],
  },
  {
    category: 'DevOps & Tools',
    skills: [
      'Git',
      'GitHub',
      'CI/CD',
      'Docker',
      'Ubuntu',
      'AWS Educate',
      'Odoo',
      'Adobe AEM',
    ],
  },
  {
    category: 'Automation & AI',
    skills: [
      'n8n',
      'WhatsApp Bots',
      'Zapier',
      'AI Agents',
      'Web Scraping',
      'Redis',
      'Creatomate',
      'OpenAI/Groq',
    ],
  },
]
