export interface ExperienceItem {
  role: string
  company: string
  period: string
  location: string
  highlights: string[]
}

export const experience: ExperienceItem[] = [
  {
    role: 'Full Stack Developer',
    company: 'Ignite Bahrain',
    period: 'Nov 2025 – Present',
    location: 'Manama, Bahrain',
    highlights: [
      'Built and managed web interfaces for Zain (Bede), Hyundai Bahrain, PrintMeOnline, and other Gulf brands with pixel-perfect UI.',
      'Developed WhatsApp AI automations and n8n workflows for CRUD operations, onboarding, and application webhooks.',
      'Handled CMS management and custom optimizations for enterprise WordPress, PHP, and Adobe AEM sites.',
    ],
  },
  {
    role: 'Odoo Developer',
    company: 'Freelance',
    period: 'Remote',
    location: 'Bahrain',
    highlights: [
      'Built ecommerce stores on Odoo.sh with custom frontend and backend module development.',
      'Managed Odoo deployments, XML configurations, and Python/JavaScript customizations.',
    ],
  },
  {
    role: 'Data Analyst',
    company: 'Propstar Technologies',
    period: 'May 2025 – Oct 2025',
    location: 'Karachi, Pakistan',
    highlights: [
      'Developed live dashboards analyzing 2.5M+ rows of QA data with Python, SQL, and Power BI (DAX, M code).',
      'Engineered Flask web apps with SQLAlchemy ORM and designed PostgreSQL pipelines for dynamic visualizations.',
      'Deployed projects on Ubuntu with Git, virtual environments, and collaborative workflows.',
    ],
  },
  {
    role: 'Full Stack Developer (Part-time)',
    company: 'Barctech',
    period: 'May 2025 – Dec 2025',
    location: 'Karachi, Pakistan · Remote',
    highlights: [
      'Designed and deployed scalable SaaS architectures using React.js and Node.js with secure RESTful APIs.',
      'Architected PostgreSQL and MongoDB schemas, optimizing query performance for high-traffic applications.',
    ],
  },
  {
    role: 'WordPress & PHP Developer',
    company: 'Jovin Tech',
    period: 'May 2024 – Feb 2025',
    location: 'Karachi, Pakistan',
    highlights: [
      'Engineered Invoice Managers, LMS, and Inventory platforms using Laravel and core PHP.',
      'Built scalable WordPress and Laravel solutions with optimized relational databases and third-party integrations.',
    ],
  },
]
