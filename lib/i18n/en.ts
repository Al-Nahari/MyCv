import type { ArchiveKey, ProjectSlug, SectionId, SkillKey } from '@/lib/data'

const en = {
  meta: {
    title: 'Mohammed Al-Nahari — Full-Stack Developer and AI Engineer',
    description:
      'Mohammed Abdulkarim Al-Nahari is a full-stack developer and AI engineer from Dhamar, Yemen. He builds web, mobile and desktop software, Arabic language models, computer vision systems and SEO-ready websites.',
  },
  ui: {
    skip: 'Skip to content',
    nav: {
      about: 'About',
      experience: 'Experience',
      projects: 'Projects',
      skills: 'Skills',
      practices: 'How I work',
      education: 'Education',
      contact: 'Contact',
    } satisfies Record<SectionId, string>,
    printCv: 'Save as PDF',
    liveSite: 'Live site',
    sourceCode: 'Source code',
    archiveTitle: 'More repositories',
    archiveCols: { project: 'Project', type: 'Type', lang: 'Language' },
    allOnGithub: 'All repositories on GitHub',
    problem: 'Problem',
    solution: 'What I built',
    switchTo: 'العربية',
    switchLabel: 'اقرأ هذه الصفحة بالعربية',
    mainNav: 'Sections',
    socialNav: 'Profiles',
  },
  person: {
    name: 'Mohammed Al-Nahari',
    fullName: 'Mohammed Abdulkarim Al-Nahari',
    role: 'Full-stack developer and AI engineer',
    tagline:
      'I design and ship software end to end: web and mobile products, data dashboards, and AI systems that run in production, not just in notebooks.',
    location: 'Dhamar, Yemen',
    status: 'Open to freelance work and full-time roles',
  },
  about: {
    paragraphs: [
      'I hold a B.Sc. in Information Technology from Thamar University (class of 2024–2025) and work as a freelance developer. My work spans the full stack: Next.js, React and Angular on the front end; Django, FastAPI, PHP and .NET on the back end; Flutter and native mobile; and C# desktop systems.',
      'Most of my recent work is in artificial intelligence. I trained an Arabic language model from scratch, built a multi-camera vehicle tracking pipeline, and designed a clinical training platform that keeps medical decisions in a deterministic rules engine while language models handle conversation.',
      'I work the way strong engineering teams do: clear domain models, clean architecture, automated tests and CI on every change, and honest documentation of what a system can and cannot do yet. On client websites I treat SEO as an engineering concern, from page structure and structured data to Core Web Vitals.',
    ],
    now: 'Now: enrolled in the government-sponsored AI Engineers Preparation Program in Dhamar, supervised by Dr. Khalid Al-Husseini.',
  },
  experience: [
    {
      period: 'Present',
      role: 'Freelance full-stack developer',
      org: 'Self-employed',
      place: 'Dhamar, Yemen (remote)',
      summary:
        'I take client projects from requirements to deployment: business websites, web applications, mobile apps and management systems.',
      points: [
        'Built and launched mazalat-riyadh.com, a Next.js business site for a shades and fences company in Riyadh, with technical SEO built in.',
        'Deliver back ends in Django, FastAPI, PHP and .NET, with REST APIs documented in OpenAPI.',
        'Ship Flutter mobile apps and C# desktop systems for business workflows.',
        'Run every project through Git flow, code review, automated tests and CI/CD with GitHub Actions and Docker.',
      ],
      stack: ['Next.js', 'Django', 'FastAPI', 'Flutter', 'C#', 'PostgreSQL', 'Docker'],
    },
    {
      period: 'Ongoing',
      role: 'AI and software engineering projects',
      org: 'Open source on GitHub',
      place: 'github.com/Al-Nahari',
      summary:
        'Independent projects in machine learning, computer vision and system design, published with documentation, evaluation notes and reproducible pipelines.',
      points: [
        'Arabic GPT: a 34.48M-parameter Arabic language model trained from scratch on about 500M tokens.',
        'YemenVision MTMC: vehicle detection, tracking and re-identification across multiple cameras.',
        'MedAI: a neuro-symbolic Arabic clinical training platform with LoRA-tuned models.',
        'Wjhati: ride-sharing and parcel delivery with HDBSCAN-based trip scheduling.',
      ],
      stack: ['Python', 'PyTorch', 'FastAPI', 'Angular', 'Django', 'MLOps'],
    },
  ],
  projects: {
    mazalat: {
      name: 'Mazalat Riyadh',
      kind: 'Client website',
      summary:
        'A live business website for a shades and fences installation company in Riyadh, built as a freelance project.',
      problem: 'The company needed to be found by customers searching for shade and fence installation in Riyadh, and to turn those visits into calls.',
      solution: 'A fast, Arabic-first Next.js site with service pages structured for search, mobile-first layouts and direct contact actions on every page.',
      facts: ['Live in production', 'Arabic RTL', 'SEO-first structure'],
    },
    arabicGpt: {
      name: 'Arabic GPT',
      kind: 'Language model',
      summary: 'An Arabic base language model trained from scratch, with a local chat studio that runs fully offline.',
      problem: 'Most language models are trained mainly on English, and using Arabic models usually means sending data to an external service.',
      solution:
        'A resumable training pipeline (ingest, deduplicate, tokenize, pack, train, evaluate, export) and an RTL chat studio with streamed responses on CPU or GPU.',
      facts: ['34.48M parameters', '~500M training tokens', '1,024-token context'],
    },
    yemenVision: {
      name: 'YemenVision MTMC',
      kind: 'Computer vision',
      summary: 'Vehicle detection, per-camera tracking, re-identification and multi-camera association, with a FastAPI back end and an Angular dashboard.',
      problem: 'Following one vehicle across several cameras needs detection, tracking and identity matching that can be checked and audited.',
      solution:
        'An installable CV core with a hash-verified model registry, plate OCR, camera-topology constraints and an explicit record of what has and has not been evaluated.',
      facts: ['21-class detector contract', 'Fails closed on unverified models', 'CLI and dashboard'],
    },
    medai: {
      name: 'MedAI',
      kind: 'Clinical AI',
      summary: 'An Arabic clinical training platform: virtual patient, lab and radiology unit, drug-safety pharmacist and OSCE examiner.',
      problem: 'Medical students need realistic practice, but general chatbots can invent drug interactions or reveal the diagnosis.',
      solution:
        'Medical authority sits in a deterministic engine for drug safety and OSCE scoring; open language models fine-tuned with LoRA adapters only handle the dialogue.',
      facts: ['Drug knowledge base of 179 substances', '20 safety check families', 'Dual LoRA adapters'],
    },
    wjhati: {
      name: 'Wjhati',
      kind: 'Mobility platform',
      summary: 'Passenger transport and parcel delivery: a Django REST back end, a Flutter client app and a smart scheduling engine.',
      problem: 'Single rides are expensive and drivers often travel empty, especially on the way back.',
      solution:
        'Every 20 seconds the scheduler clusters pending requests with HDBSCAN, merges passengers and parcels into shared trips, picks the closest driver and orders the stops.',
      facts: ['Shared passenger and parcel trips', 'Celery background jobs', 'CI with GitHub Actions'],
    },
    adidas: {
      name: 'Adidas US sales analysis',
      kind: 'Data analysis',
      summary: 'An interactive Power BI dashboard for Adidas sales in the United States.',
      problem: 'Large sales datasets are hard to compare by region, product and sales channel.',
      solution: 'Cleaned and modeled the data, then built a dashboard with clear KPIs and drill-down views.',
      facts: ['Power BI', 'KPI dashboard'],
    },
  } satisfies Record<ProjectSlug, unknown>,
  archive: {
    newsDdd: { name: 'News DDD', type: 'News platform built with domain-driven design' },
    erp: { name: 'ERP', type: 'Enterprise resource planning system' },
    airline: { name: 'AirLine', type: 'Flight ticket booking system' },
    hospital: { name: 'Hospital', type: 'Hospital management system' },
    store: { name: 'Store', type: 'E-commerce store' },
    homemade: { name: 'Homemade Products', type: 'Marketplace for homemade products' },
    healthRisk: { name: 'Student Health Risk', type: 'Machine learning risk prediction' },
    malware: { name: 'Malware Scanner', type: 'Security tool' },
    iot: { name: 'IoT LED', type: 'Remote device control over the internet' },
    wjhatiClient: { name: 'Wjhati Client', type: 'Flutter app for the Wjhati platform' },
    sqlPy: { name: 'Sql_py', type: 'Python and SQL database work' },
  } satisfies Record<ArchiveKey, { name: string; type: string }>,
  skills: {
    languages: 'Languages',
    frontend: 'Front end',
    backend: 'Back end and APIs',
    mobile: 'Mobile and desktop',
    ai: 'AI and data',
    data: 'Databases',
    devops: 'Delivery and infrastructure',
    seo: 'Search engine optimization',
  } satisfies Record<SkillKey, string>,
  practices: [
    { name: 'Agile and Scrum', detail: 'Short iterations, a visible backlog and a working increment at the end of every sprint.' },
    { name: 'Domain-driven design', detail: 'The code speaks the business language: bounded contexts, aggregates and explicit domain events.' },
    { name: 'Clean architecture and SOLID', detail: 'Business rules stay independent of frameworks, databases and UI, so each can change without the others.' },
    { name: 'Test-driven development', detail: 'Unit and integration tests written alongside the code, and run automatically on every change.' },
    { name: 'CI/CD, Git flow and code review', detail: 'Feature branches, reviewed pull requests and pipelines that test, build and deploy.' },
    { name: 'Microservices and modular monoliths', detail: 'Start as a well-structured modular monolith; split services only where scale or ownership demands it.' },
    { name: 'API design with OpenAPI', detail: 'Contract-first REST APIs with consistent errors, versioning and generated documentation.' },
    { name: 'MLOps', detail: 'Reproducible data pipelines, tracked experiments, verified model artifacts and honest evaluation reports.' },
  ],
  education: [
    {
      period: 'In progress',
      title: 'AI Engineers Preparation Program',
      org: 'Government-sponsored program, supervised by Dr. Khalid Al-Husseini',
      place: 'Dhamar, Yemen',
      detail: 'An intensive program preparing AI engineers in Yemen and building local capacity in artificial intelligence.',
    },
    {
      period: '2024–2025',
      title: 'B.Sc. in Information Technology',
      org: 'Thamar University',
      place: 'Dhamar, Yemen',
      detail: 'Software engineering, database systems, computer networks and information systems.',
    },
  ],
  contact: {
    heading: 'Have a project or a role in mind?',
    body: 'Tell me what you are building and what you need. Email and WhatsApp are the fastest ways to reach me.',
    services:
      'I can help with web applications, back ends and APIs, mobile apps, AI and computer vision features, data dashboards, and SEO for new or existing websites.',
    channels: { email: 'Email', whatsapp: 'WhatsApp', telegram: 'Telegram', github: 'GitHub', facebook: 'Facebook', instagram: 'Instagram' },
  },
  footer: 'Built with Next.js and deployed on Vercel. Designed for speed, accessibility and print.',
}

export default en
export type Dictionary = typeof en
