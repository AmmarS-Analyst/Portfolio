export type ProjectCategory =
  | 'all'
  | 'fullstack'
  | 'data'
  | 'automation'
  | 'systems'

export interface ProjectItem {
  id: string
  title: string
  description: string
  category: Exclude<ProjectCategory, 'all'>
  stack: string[]
  github?: string
  demo?: string
  featured?: boolean
}

export const projectCategories: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'data', label: 'Data' },
  { id: 'automation', label: 'Automation' },
  { id: 'systems', label: 'Systems' },
]

export const projects: ProjectItem[] = [
  {
    id: 'printmeonline',
    title: 'PrintMeOnline 3.0',
    description:
      'AI-driven automated ecommerce platform with dynamic product skinning engine, Supabase auth, and WooCommerce REST API integration.',
    category: 'fullstack',
    stack: ['React', 'Vite', 'Next.js', 'Supabase', 'WooCommerce'],
    demo: 'https://printme.online/',
    featured: true,
  },
  {
    id: 'webscrapper',
    title: 'Web Scraper Microservice',
    description:
      'Web crawl microservice with Playwright extraction, typed APIs for colors, fonts, and images, plus Supabase storage.',
    category: 'automation',
    stack: ['TypeScript', 'Playwright', 'Supabase', 'Node.js'],
    github: 'https://github.com/AmmarS-Analyst/webscrapper',
  },
  {
    id: 'ai-inbox',
    title: 'AI Inbox Assistant',
    description:
      'Transforms incoming messages into structured support tickets with AI extraction, reply suggestions, and multi-language RTL support.',
    category: 'fullstack',
    stack: ['Next.js', 'Express', 'PostgreSQL', 'OpenAI/Groq'],
    github: 'https://github.com/AmmarS-Analyst/Ai_Inbox_Assistant',
    demo: 'https://ai-inbox-assistant-one.vercel.app',
    featured: true,
  },
  {
    id: 'dns-filter',
    title: 'DNS Content Filter',
    description:
      'High-performance Windows service in Rust for system-wide DNS filtering, VPN detection, and content blocking with TOML config.',
    category: 'systems',
    stack: ['Rust', 'Windows Service', 'TOML', 'PowerShell'],
    github: 'https://github.com/AmmarS-Analyst/DNS-Content-Filter',
    featured: true,
  },
  {
    id: 'wfms',
    title: 'Work Force Management System',
    description:
      'Flask-based call center management with RBAC, bulk CSV ingestion at 5K+ rows/sec, and hierarchical team distribution.',
    category: 'fullstack',
    stack: ['Python', 'Flask', 'PostgreSQL', 'SQLAlchemy', 'Tailwind'],
    github: 'https://github.com/AmmarS-Analyst/Work-Force-Management-System',
  },
  {
    id: 'whatsapp-n8n',
    title: 'WhatsApp AI Bots + n8n',
    description:
      'AI WhatsApp chatbots performing CRUD operations, onboarding workflows, and app webhook integrations via n8n automation.',
    category: 'automation',
    stack: ['n8n', 'WhatsApp API', 'Node.js', 'PostgreSQL'],
  },
  {
    id: 'pdf-jpg',
    title: 'PDF to JPG Microservice',
    description:
      'Backend webservice converting PDF documents to JPG images with Sharp, designed for high-throughput document processing.',
    category: 'automation',
    stack: ['Node.js', 'Sharp', 'REST API'],
  },
  {
    id: 'crypto-etl',
    title: 'Live Crypto ETL Pipeline',
    description:
      'Real-time cryptocurrency data pipeline with extraction, transformation, and loading into PostgreSQL for analytics.',
    category: 'data',
    stack: ['Python', 'PostgreSQL', 'ETL', 'APIs'],
    github: 'https://github.com/AmmarS-Analyst/Live-Crypto-ETL-ELT-Pipeline',
  },
  {
    id: 'baitec3r',
    title: 'Baitec3r',
    description:
      'Modern web application built with React and Vite, deployed on Vercel for Baitech client work.',
    category: 'fullstack',
    stack: ['React', 'Vite', 'CSS'],
    github: 'https://github.com/AmmarS-Analyst/Baitec3r',
    demo: 'https://baitec3r.vercel.app',
  },
  {
    id: 'odoo-ecommerce',
    title: 'Odoo Ecommerce Store',
    description:
      'Full ecommerce store on Odoo.sh with custom frontend, backend modules, and XML-based configuration management.',
    category: 'fullstack',
    stack: ['Odoo', 'Python', 'JavaScript', 'XML'],
  },
  {
    id: 'students-ms',
    title: 'Students Management System',
    description:
      'Desktop application for managing student records, enrollment, and academic data with C# and .NET.',
    category: 'fullstack',
    stack: ['C#', '.NET', 'SQL Server'],
    github: 'https://github.com/AmmarS-Analyst/Students-Management-System',
  },
  {
    id: 'chat-app',
    title: 'Chat Application',
    description:
      'Real-time chat application built with Java, featuring socket-based messaging and user management.',
    category: 'fullstack',
    stack: ['Java', 'Sockets', 'Swing'],
    github: 'https://github.com/AmmarS-Analyst/Chat-Application',
  },
  {
    id: 'hfg',
    title: 'HFG Application',
    description:
      'TypeScript web application deployed on Vercel with modern frontend architecture.',
    category: 'fullstack',
    stack: ['TypeScript', 'React', 'Vercel'],
    github: 'https://github.com/AmmarS-Analyst/hfg',
    demo: 'https://hfg-hazel.vercel.app',
  },
]
