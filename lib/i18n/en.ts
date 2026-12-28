const en = {
  meta: {
    title: 'Mohammed Al-Nahari | Full-Stack Developer & AI Engineer',
    description:
      'Mohammed Abdulkarim Al-Nahari — Yemeni software developer from Dhamar with a B.Sc. in Information Technology from Thamar University. Builds web, mobile and desktop applications, data dashboards, and AI solutions including Arabic language models and computer vision systems.',
  },
  nav: {
    about: 'About',
    services: 'Services',
    projects: 'Projects',
    skills: 'Skills',
    experience: 'Experience',
    education: 'Education',
    certifications: 'Training',
    contact: 'Contact',
    cta: "Let's Talk",
  },
  hero: {
    badge: 'Available for freelance projects & job opportunities',
    firstName: 'Mohammed',
    lastName: 'Al-Nahari',
    subtitle:
      'Full-Stack Software Developer and AI Engineer from Yemen. I build web, mobile and desktop applications, data dashboards, and practical AI systems — from Arabic language models to computer vision.',
    ctaPrimary: 'View My Work',
    ctaSecondary: 'Hire Me',
  },
  about: {
    label: 'About Me',
    titleLine1: 'Developer who builds',
    titleLine2: 'real solutions',
    intro:
      "I'm Mohammed Abdulkarim Al-Nahari, a software developer based in Dhamar, Yemen, holding a B.Sc. in Information Technology from Thamar University (class of 2024–2025). I work as a freelance developer, building web, mobile and desktop applications, designing databases, analyzing data, and developing AI and machine learning solutions. I'm currently enrolled in the government-sponsored AI Engineers Preparation Program in Dhamar, deepening my work in artificial intelligence.",
    highlights: [
      {
        title: 'Full-Stack Development',
        description:
          'Web platforms with Next.js, React and Angular on the front end, and Django, Django REST Framework, FastAPI and PHP on the back end — plus Flutter mobile apps and C# desktop systems.',
      },
      {
        title: 'Artificial Intelligence',
        description:
          'Trained an Arabic language model from scratch, built a multi-camera vehicle tracking system, and designed a neuro-symbolic clinical training platform with LoRA-tuned language models.',
      },
      {
        title: 'Delivered for Clients',
        description:
          'As a freelancer I deliver production websites such as mazalat-riyadh.com — a live Next.js business site for a shades and fences installation company in Riyadh.',
      },
    ],
    statsTitle: 'At a glance',
    stats: [
      { value: '25+', label: 'Public GitHub Repositories' },
      { value: '4', label: 'AI & ML Projects' },
      { value: '7', label: 'Programming Languages' },
      { value: 'B.Sc.', label: 'Information Technology' },
    ],
  },
  services: {
    label: 'Services',
    title: 'What I can do for you',
    subtitle:
      'Freelance development services — from a business website to a complete system with a mobile app and an AI component.',
    items: [
      {
        title: 'Web Development',
        description:
          'Fast, responsive, SEO-friendly websites and web applications with Next.js, React and Angular.',
      },
      {
        title: 'Backend & APIs',
        description:
          'REST APIs and backend systems with Django, Django REST Framework, FastAPI and PHP — with authentication, background jobs and clean architecture.',
      },
      {
        title: 'Mobile Apps',
        description: 'Cross-platform mobile applications for Android and iOS built with Flutter.',
      },
      {
        title: 'AI & Machine Learning',
        description:
          'Custom AI solutions: language models, Arabic NLP, model fine-tuning with LoRA, and integrating models into real applications.',
      },
      {
        title: 'Computer Vision',
        description: 'Object detection, tracking and re-identification pipelines for video and camera systems.',
      },
      {
        title: 'Data Analysis & Dashboards',
        description: 'Turning raw data into clear insights and interactive dashboards with Power BI and Python.',
      },
      {
        title: 'Database Design',
        description: 'Designing and optimizing databases with PostgreSQL, MySQL, SQL Server and SQLite.',
      },
      {
        title: 'Desktop Applications',
        description: 'Management and business systems for Windows built with C# and .NET.',
      },
      {
        title: 'Deployment',
        description: 'Deploying applications with Docker, GitHub Actions and Vercel.',
      },
    ],
  },
  projects: {
    label: 'Projects',
    title: 'Selected work',
    featuredBadge: 'Featured Project',
    projectBadge: 'Project',
    problemLabel: 'Problem',
    solutionLabel: 'Solution',
    liveDemo: 'Live Site',
    sourceCode: 'Source Code',
    viewAll: 'View all on GitHub',
    items: [
      {
        title: 'Mazalat Riyadh',
        description:
          'A live business website for a shades and fences installation company in Riyadh, Saudi Arabia, built with Next.js as a freelance project.',
        problem:
          'The company needed a professional online presence to showcase its services and reach customers searching for shade and fence installation in Riyadh.',
        solution:
          'Built and launched a fast, responsive, Arabic-first Next.js website with SEO-focused pages that present the services and make it easy for customers to get in touch.',
      },
      {
        title: 'Arabic GPT',
        description:
          'An Arabic base language model (34.48M parameters) trained from scratch on ~500M tokens, with a local Arabic chat studio that runs fully offline.',
        problem:
          'Most language models are trained mainly on English, and running Arabic models usually depends on external services.',
        solution:
          'Built a resumable training pipeline (ingest → dedup → tokenizer → pack → train → evaluate → export) and an RTL chat studio with Flask and SSE streaming that runs locally on CPU or GPU.',
      },
      {
        title: 'YemenVision MTMC',
        description:
          'A computer vision system for vehicle detection, per-camera tracking, vehicle re-identification and multi-camera association, with a FastAPI backend and an Angular dashboard.',
        problem:
          'Following the same vehicle across several cameras requires detection, tracking and identity matching that can be verified and audited.',
        solution:
          'Developed an installable CV core with a verified model registry, plate OCR, camera-topology constraints and documented, honest evaluation status.',
      },
      {
        title: 'MedAI',
        description:
          'An Arabic clinical training platform: virtual patient simulator, lab and radiology unit, drug safety pharmacist and OSCE examiner.',
        problem:
          'Medical students need realistic practice, but general chatbots can hallucinate drug interactions or leak the diagnosis.',
        solution:
          'Designed a neuro-symbolic architecture: a deterministic clinical rules engine for drug safety and OSCE scoring, combined with open language models fine-tuned using LoRA adapters.',
      },
      {
        title: 'Wjhati',
        description:
          'A passenger transport and parcel delivery system: Django REST backend, Flutter client app, and a smart scheduling engine.',
        problem: 'Single rides are expensive and drivers often travel empty, especially on return trips.',
        solution:
          'Built a scheduling engine that clusters nearby requests with HDBSCAN, combines passengers and parcels in one shared trip, picks the nearest driver and optimizes the route.',
      },
      {
        title: 'Adidas US Sales Analysis',
        description: 'An interactive Power BI dashboard analyzing Adidas sales data in the United States.',
        problem: 'Large sales datasets are hard to read and compare by region, product and sales channel.',
        solution: 'Cleaned and modeled the data and built an interactive dashboard with clear KPIs and visuals.',
      },
    ],
  },
  skills: {
    label: 'Skills',
    title: 'Technologies I work with',
    subtitle: 'Tools used in my real projects — across web, mobile, desktop, data and AI.',
    categoryNames: ['Languages', 'Frontend', 'Backend', 'Mobile & Desktop', 'AI & Data', 'Databases', 'Tools & Infrastructure'],
  },
  experience: {
    label: 'Experience',
    title: 'Professional journey',
    items: [
      {
        role: 'Freelance Full-Stack Developer',
        company: 'Self-employed',
        location: 'Dhamar, Yemen · Remote',
        period: 'Present',
        description:
          'Building websites, web applications, mobile apps and management systems for clients, from requirements through deployment.',
        achievements: [
          'Delivered mazalat-riyadh.com, a live Next.js business website for a company in Riyadh',
          'Build backends with Django, FastAPI and PHP and front ends with Next.js, React and Angular',
          'Develop Flutter mobile apps and C# desktop systems',
          'Design databases and deploy projects with Docker, GitHub Actions and Vercel',
        ],
      },
      {
        role: 'AI & Software Projects',
        company: 'Open source on GitHub',
        location: 'github.com/Al-Nahari',
        period: 'Ongoing',
        description:
          'Designing and building independent projects in AI, computer vision, data analysis and software systems, published on GitHub.',
        achievements: [
          'Trained Arabic GPT, a 34.48M-parameter Arabic language model, from scratch',
          'Built YemenVision MTMC for multi-camera vehicle tracking and re-identification',
          'Designed MedAI, a neuro-symbolic Arabic clinical training platform',
          'Built Wjhati, a ride-sharing and delivery system with HDBSCAN-based scheduling',
        ],
      },
    ],
  },
  education: {
    label: 'Education',
    title: 'Education & training',
    items: [
      {
        degree: 'AI Engineers Preparation Program',
        institution: 'Government-sponsored program · Supervised by Dr. Khalid Al-Husseini',
        location: 'Dhamar, Yemen',
        period: 'In progress',
        description:
          'An intensive government-sponsored program for preparing AI engineers in Yemen, focused on building local capacity in artificial intelligence.',
        achievements: ['Machine learning and deep learning', 'Applied AI projects', 'Currently enrolled'],
      },
      {
        degree: 'Bachelor of Information Technology',
        institution: 'Thamar University',
        location: 'Dhamar, Yemen',
        period: 'Graduated 2024–2025',
        description:
          'Studied software development, databases, networking and information systems.',
        achievements: ['Software engineering', 'Database systems', 'Computer networks'],
      },
    ],
  },
  certifications: {
    label: 'Training',
    title: 'Training & programs',
    subtitle: '',
    ctaText: "Interested in working together? Let's discuss your project.",
    ctaButton: 'Get in Touch',
    items: [] as { title: string; issuer: string; date: string }[],
  },
  contact: {
    label: 'Contact',
    titleLine1: "Let's work",
    titleLine2: 'together',
    subtitle: 'Have a project or an opportunity? Reach me by email, WhatsApp or Telegram.',
    availability: 'Available for freelance & full-time',
    connect: 'Connect',
    socials: [
      { label: 'Email', value: 'm.ak.nahari.com@gmail.com' },
      { label: 'WhatsApp', value: '+967 771 735 416' },
      { label: 'Telegram', value: '@m_ak_nahari' },
      { label: 'GitHub', value: 'github.com/Al-Nahari' },
      { label: 'Facebook', value: 'Mohammed Abdulkarim Al-Nahari' },
      { label: 'Instagram', value: '@m_ak_nahari' },
    ],
  },
  footer: {
    name: 'Mohammed Al-Nahari',
    tagline: 'Full-Stack Software Developer and AI Engineer from Dhamar, Yemen.',
    navTitle: 'Navigation',
    connectTitle: 'Connect',
    rights: 'All rights reserved.',
  },
  dotNav: {
    hero: 'Home',
    about: 'About',
    services: 'Services',
    projects: 'Projects',
    skills: 'Skills',
    experience: 'Experience',
    education: 'Education',
    certifications: 'Training',
    contact: 'Contact',
  },
}

export default en
export type Dictionary = typeof en
