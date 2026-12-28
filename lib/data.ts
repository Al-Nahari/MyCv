import {
  Code2, Rocket, Brain, Globe, Server, Smartphone, Database, Cloud, Monitor, Eye,
  LineChart, Cpu, Wrench, GraduationCap, Award, Mail, Github, Facebook, Instagram,
  Send, MessageCircle,
} from 'lucide-react'

// Single source of truth for personal links — used by contact, footer and metadata.
export const profile = {
  name: 'Mohammed Abdulkarim Al-Nahari',
  email: 'm.ak.nahari.com@gmail.com',
  phone: '+967771735416',
  github: 'https://github.com/Al-Nahari',
  whatsapp: 'https://wa.me/967771735416',
  telegram: 'https://t.me/m_ak_nahari',
  facebook: 'https://www.facebook.com/profile.php?id=100077995458453',
  instagram: 'https://www.instagram.com/m_ak_nahari/',
}

// Tech pill colors for the hero section
export const techPills = [
  { label: 'Python', color: 'from-cyan-500 to-blue-500' },
  { label: 'PyTorch', color: 'from-orange-500 to-red-500' },
  { label: 'Next.js', color: 'from-blue-500 to-cyan-400' },
  { label: 'Angular', color: 'from-violet-500 to-purple-400' },
  { label: 'Django', color: 'from-emerald-500 to-lime-500' },
  { label: 'FastAPI', color: 'from-teal-400 to-cyan-500' },
  { label: 'Flutter', color: 'from-sky-500 to-blue-500' },
  { label: 'C#', color: 'from-purple-500 to-violet-500' },
  { label: 'PostgreSQL', color: 'from-indigo-500 to-purple-500' },
  { label: 'Power BI', color: 'from-yellow-500 to-amber-500' },
]

export const aboutIcons = [Code2, Brain, Rocket]
export const aboutGradients = ['from-blue-500 to-cyan-400', 'from-violet-500 to-purple-600', 'from-emerald-500 to-teal-500']

export const serviceIcons = [Globe, Server, Smartphone, Brain, Eye, LineChart, Database, Monitor, Cloud]
export const serviceGradients = [
  'from-blue-500 to-cyan-400',
  'from-purple-500 to-violet-500',
  'from-emerald-500 to-teal-500',
  'from-violet-500 to-purple-600',
  'from-cyan-500 to-blue-500',
  'from-teal-500 to-emerald-500',
  'from-indigo-500 to-blue-500',
  'from-blue-500 to-indigo-500',
  'from-sky-400 to-cyan-500',
]

export const skillIcons = [Code2, Globe, Server, Smartphone, Cpu, Database, Wrench]
export const skillGradients = [
  'from-blue-500 to-cyan-400',
  'from-cyan-500 to-blue-500',
  'from-purple-500 to-violet-500',
  'from-emerald-500 to-teal-500',
  'from-violet-500 to-purple-600',
  'from-indigo-500 to-blue-500',
  'from-blue-500 to-indigo-500',
]

export const skillCategoryTags = [
  ['Python', 'TypeScript', 'JavaScript', 'C#', 'PHP', 'Dart', 'SQL'],
  ['Next.js', 'React', 'Angular', 'Tailwind CSS', 'Bootstrap', 'HTML5', 'CSS3'],
  ['Django', 'Django REST Framework', 'FastAPI', 'Flask', 'Celery', 'PHP', 'REST APIs'],
  ['Flutter', 'Dart', 'C# .NET', 'Windows Desktop Apps'],
  ['PyTorch', 'LLMs', 'NLP', 'LoRA Fine-Tuning', 'Computer Vision', 'Object Tracking', 'HDBSCAN', 'Jupyter', 'Power BI'],
  ['PostgreSQL', 'MySQL', 'SQL Server', 'SQLite'],
  ['Git', 'GitHub', 'GitHub Actions', 'Docker', 'Docker Compose', 'Vercel', 'Networking', 'IoT'],
]

export const skillCloudTags = [
  'Python', 'TypeScript', 'JavaScript', 'C#', 'PHP', 'Dart', 'SQL', 'Next.js', 'React', 'Angular',
  'Tailwind CSS', 'Bootstrap', 'Django', 'Django REST Framework', 'FastAPI', 'Flask', 'Celery',
  'Flutter', '.NET', 'PyTorch', 'LLMs', 'NLP', 'LoRA', 'Computer Vision', 'Power BI', 'Jupyter',
  'PostgreSQL', 'MySQL', 'SQL Server', 'SQLite', 'Git', 'GitHub Actions', 'Docker', 'Vercel',
  'Networking', 'IoT',
]

export const projectMeta = [
  {
    id: 1,
    tags: ['Next.js', 'React', 'SEO', 'Responsive Design', 'Arabic RTL'],
    liveUrl: 'https://mazalat-riyadh.com',
    githubUrl: '',
    color: 'from-blue-500 to-cyan-400',
    featured: true,
  },
  {
    id: 2,
    tags: ['Python', 'PyTorch', 'LLM', 'Arabic NLP', 'Flask', 'SSE'],
    liveUrl: '',
    githubUrl: 'https://github.com/Al-Nahari/Arabic-GPT',
    color: 'from-violet-500 to-purple-400',
    featured: true,
  },
  {
    id: 3,
    tags: ['Python', 'Computer Vision', 'Object Detection', 'ReID', 'OCR', 'FastAPI', 'Angular'],
    liveUrl: '',
    githubUrl: 'https://github.com/Al-Nahari/YemenVision-MTMC',
    color: 'from-cyan-500 to-blue-500',
    featured: true,
  },
  {
    id: 4,
    tags: ['Python', 'LLMs', 'LoRA', 'Neuro-Symbolic AI', 'Google Colab'],
    liveUrl: '',
    githubUrl: 'https://github.com/Al-Nahari/MedAi',
    color: 'from-emerald-500 to-teal-500',
    featured: true,
  },
  {
    id: 5,
    tags: ['Django REST Framework', 'Celery', 'PostgreSQL', 'Docker Compose', 'HDBSCAN', 'Flutter'],
    liveUrl: '',
    githubUrl: 'https://github.com/Al-Nahari/wjhati_django',
    color: 'from-emerald-500 to-lime-500',
    featured: false,
  },
  {
    id: 6,
    tags: ['Power BI', 'Data Analysis', 'Data Visualization'],
    liveUrl: '',
    githubUrl: 'https://github.com/Al-Nahari/Analysis-Adidas-US-sales',
    color: 'from-yellow-500 to-amber-500',
    featured: false,
  },
]

export const experienceMeta = [
  { id: 1, color: 'from-blue-500 to-cyan-400' },
  { id: 2, color: 'from-violet-500 to-purple-600' },
]

export const educationMeta = [
  { id: 1, color: 'from-violet-500 to-purple-600', icon: Brain },
  { id: 2, color: 'from-blue-500 to-cyan-400', icon: GraduationCap },
]

export const certificationMeta: { id: number; credentialUrl: string; color: string }[] = []

export const certificationIcon = Award

// Order must match dict.contact.socials
export const socialMeta = [
  { icon: Mail, href: `mailto:${profile.email}`, color: 'from-blue-500 to-cyan-400' },
  { icon: MessageCircle, href: profile.whatsapp, color: 'from-emerald-500 to-green-600' },
  { icon: Send, href: profile.telegram, color: 'from-sky-400 to-blue-500' },
  { icon: Github, href: profile.github, color: 'from-gray-600 to-gray-800' },
  { icon: Facebook, href: profile.facebook, color: 'from-blue-600 to-blue-700' },
  { icon: Instagram, href: profile.instagram, color: 'from-pink-500 to-orange-400' },
]

export const SECTION_IDS = ['hero', 'about', 'services', 'projects', 'skills', 'experience', 'education', 'contact'] as const
