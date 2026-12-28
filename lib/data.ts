// Locale-independent facts: links, stacks and URLs. Text lives in lib/i18n/{en,ar}.ts.

export const profile = {
  nameEn: 'Mohammed Abdulkarim Al-Nahari',
  nameAr: 'Ù…Ø­Ù…Ø¯ Ø¹Ø¨Ø¯Ø§Ù„ÙƒØ±ÙŠÙ… Ø§Ù„Ù†Ù‡Ø§Ø±ÙŠ',
  email: 'm.ak.nahari.com@gmail.com',
  phone: '+967771735416',
  phoneDisplay: '+967 771 735 416',
  github: 'https://github.com/Al-Nahari',
  whatsapp: 'https://wa.me/967771735416',
  telegram: 'https://t.me/m_ak_nahari',
  facebook: 'https://www.facebook.com/profile.php?id=100077995458453',
  instagram: 'https://www.instagram.com/m_ak_nahari/',
}

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000')

export type ProjectSlug = 'mazalat' | 'arabicGpt' | 'yemenVision' | 'medai' | 'wjhati' | 'adidas'

export const projectLinks: Record<ProjectSlug, { live?: string; repo?: string; stack: string[]; flow: string[] }> = {
  mazalat: {
    live: 'https://mazalat-riyadh.com',
    stack: ['Next.js', 'React', 'Technical SEO', 'Arabic RTL', 'Responsive design'],
    flow: ['Service pages', 'Next.js rendering', 'Technical SEO', 'Mobile-first UI', 'Call and WhatsApp'],
  },
  arabicGpt: {
    repo: 'https://github.com/Al-Nahari/Arabic-GPT',
    stack: ['Python', 'PyTorch', 'Flask', 'SSE', 'Google Colab'],
    flow: ['Ingest', 'Dedup', 'Tokenizer', 'Pack', 'Train', 'Evaluate', 'Export', 'Local studio'],
  },
  yemenVision: {
    repo: 'https://github.com/Al-Nahari/YemenVision-MTMC',
    stack: ['Python', 'Object Detection', 'Tracking', 'ReID', 'OCR', 'FastAPI', 'Angular'],
    flow: ['Video', 'Detector', 'Tracker', 'ReID', 'Topology', 'MTMC', 'Dashboard'],
  },
  medai: {
    repo: 'https://github.com/Al-Nahari/MedAi',
    stack: ['Python', 'LLMs', 'LoRA', 'Rules Engine', 'Google Colab'],
    flow: ['Case file', 'Rules engine', 'Dual LoRA LLM', 'Leak guard', 'OSCE score'],
  },
  wjhati: {
    repo: 'https://github.com/Al-Nahari/wjhati_django',
    stack: ['Django REST Framework', 'Celery', 'PostgreSQL', 'Docker Compose', 'HDBSCAN', 'Flutter'],
    flow: ['Requests', 'HDBSCAN clusters', 'Driver match', 'Route order', 'Shared trip'],
  },
  adidas: {
    repo: 'https://github.com/Al-Nahari/Analysis-Adidas-US-sales',
    stack: ['Power BI', 'Data Modeling', 'Data Visualization'],
    flow: ['Raw sales', 'Cleaning', 'Data model', 'KPIs', 'Dashboard'],
  },
}

export const featuredOrder: ProjectSlug[] = ['mazalat', 'arabicGpt', 'yemenVision', 'medai', 'wjhati', 'adidas']

// Other public repositories, shown in the compact archive table.
export const archive = [
  { key: 'newsDdd', repo: 'News_DDD', lang: 'Python' },
  { key: 'erp', repo: 'ERP', lang: 'C#' },
  { key: 'airline', repo: 'AirLine', lang: 'C#' },
  { key: 'hospital', repo: 'Hospital', lang: 'PHP' },
  { key: 'store', repo: 'store', lang: 'Python' },
  { key: 'homemade', repo: 'Marketing-of-Homemade-Products', lang: 'PHP' },
  { key: 'healthRisk', repo: 'Predicting-Student-Health-Risk-Ulima', lang: 'Jupyter' },
  { key: 'malware', repo: 'malware_scanner', lang: 'Python' },
  { key: 'iot', repo: 'IOT-LED', lang: 'JavaScript' },
  { key: 'wjhatiClient', repo: 'wjhati_client', lang: 'Dart' },
  { key: 'sqlPy', repo: 'Sql_py', lang: 'Python' },
] as const

export type ArchiveKey = (typeof archive)[number]['key']

export const skillGroups: { key: SkillKey; items: string[] }[] = [
  {
    key: 'languages',
    items: ['Python', 'TypeScript', 'JavaScript', 'C#', 'Java', 'Kotlin', 'Go', 'Rust', 'C++', 'Swift', 'Dart', 'PHP', 'R', 'SQL', 'Bash', 'PowerShell'],
  },
  { key: 'frontend', items: ['Next.js', 'React', 'Angular', 'Tailwind CSS', 'Bootstrap', 'HTML5', 'CSS3'] },
  { key: 'backend', items: ['Django', 'Django REST Framework', 'FastAPI', 'Flask', 'Celery', 'PHP', '.NET', 'REST', 'OpenAPI'] },
  { key: 'mobile', items: ['Flutter', 'Kotlin (Android)', 'Swift (iOS)', 'C# / .NET desktop'] },
  { key: 'ai', items: ['PyTorch', 'LLMs', 'LoRA fine-tuning', 'NLP', 'Computer vision', 'Object tracking', 'scikit-learn', 'HDBSCAN', 'Jupyter', 'Power BI', 'R'] },
  { key: 'data', items: ['PostgreSQL', 'MySQL', 'SQL Server', 'SQLite'] },
  { key: 'devops', items: ['Git', 'GitHub Actions', 'Docker', 'Docker Compose', 'Vercel', 'Networking', 'IoT'] },
  { key: 'seo', items: ['Technical SEO', 'On-page SEO', 'Schema.org / JSON-LD', 'Core Web Vitals', 'Arabic & bilingual SEO', 'hreflang'] },
]

export type SkillKey = 'languages' | 'frontend' | 'backend' | 'mobile' | 'ai' | 'data' | 'devops' | 'seo'

export const SECTION_IDS = ['expertise', 'projects', 'skills', 'process', 'journey', 'contact'] as const
export type SectionId = (typeof SECTION_IDS)[number]
