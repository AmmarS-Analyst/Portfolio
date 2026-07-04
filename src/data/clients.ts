export interface ClientItem {
  name: string
  url: string
  role: string
  stack: string[]
  initial: string
}

export const clients: ClientItem[] = [
  {
    name: 'Bede by Zain',
    url: 'https://bede.bh/',
    role: 'Frontend development for Shariah-compliant fintech platform',
    stack: ['React', 'Fintech', 'AI Services'],
    initial: 'B',
  },
  {
    name: 'Hyundai Bahrain',
    url: 'https://hyundai.bahrainerp.com/wp/',
    role: 'Web interface & digital transformation for automotive brand',
    stack: ['WordPress', 'AEM', 'Enterprise'],
    initial: 'H',
  },
  {
    name: 'Lamborghini Club Bahrain',
    url: 'https://behbehani.com.bh/lamborghini-bahrain',
    role: 'Premium brand web experience for luxury automotive',
    stack: ['WordPress', 'Cornerstone', 'Brand'],
    initial: 'L',
  },
  {
    name: 'V-Marine',
    url: 'https://v-marine.com/',
    role: 'Corporate website for marine hospitality structures',
    stack: ['WordPress', 'Cornerstone', 'Enterprise'],
    initial: 'V',
  },
  {
    name: 'FMH Bahrain',
    url: 'https://fmh.bh/en/',
    role: 'Microfinance platform web development & optimization',
    stack: ['WordPress', 'Enterprise', 'CMS'],
    initial: 'F',
  },
  {
    name: 'Baitech',
    url: 'https://baitec3r.vercel.app',
    role: 'Modern React/Vite web application',
    stack: ['React', 'Vite', 'TypeScript'],
    initial: 'B',
  },
  {
    name: 'PrintMe.online',
    url: 'https://printme.online/',
    role: 'AI-driven ecommerce platform with dynamic product skinning',
    stack: ['React', 'Next.js', 'Supabase'],
    initial: 'P',
  },
  {
    name: 'Sparkflow',
    url: 'https://sparkflow.com/',
    role: 'Data analytics & Power BI integration platform',
    stack: ['Power BI', 'Data Analytics', 'ERP'],
    initial: 'S',
  },
]
