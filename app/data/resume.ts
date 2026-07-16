export interface Experience {
  id: string
  company: string
  role: string
  duration: string
  description: string
  learnings: string[]
  technologies: string[]
  type: 'work' | 'project'
  link?: string
}

export interface Interest {
  id: string
  name: string
  icon: string
  description: string
  details?: string[]
}

export const experiences: Experience[] = [
  {
    id: 'dell',
    company: 'Dell Technologies',
    role: 'Software Engineer',
    duration: 'Present',
    description: 'Currently working as a Software Engineer at Dell Technologies.',
    learnings: [],
    technologies: [],
    type: 'work',
  },
  {
    id: 'cpf',
    company: 'CPF Board',
    role: 'GenAI & Customer Engagement Intern',
    duration: 'Previous Internship',
    description: 'Working on Generative AI solutions for customer engagement and service optimization.',
    learnings: [
      'Developing GenAI-powered customer service tools',
      'Building LLM-based applications to help various departments in CPF Board in their daily tasks',
      'Implementing conversational AI interfaces',
    ],
    technologies: ['GenAI', 'LLMs', 'Python', 'Docker', 'FastAPI', 'NextJS', 'Node.js', 'React'],
    type: 'work',
  },
  {
    id: 'attribute-data',
    company: 'Attribute Data',
    role: 'Data Intern',
    duration: 'Jan 2025 – Jun 2025',
    description: 'Maintained dashboards and automated reporting workflows for data-driven insights.',
    learnings: [
      'Maintained and improved dashboards using Tableau, Adobe Analytics, and Excel',
      'Led team adoption of Asana for project management',
      'Automated data processing with VBA scripts to generate slides/docs',
    ],
    technologies: ['Tableau', 'Adobe Analytics', 'Excel', 'VBA', 'Asana', 'Python'],
    type: 'work',
  },
  {
    id: 'growntech',
    company: 'Growntech',
    role: 'Data Intern',
    duration: 'Jul 2024 – Sep 2024',
    description: 'Computer vision and data collection for aquaculture applications.',
    learnings: [
      'Prepared labeled image datasets using Labelme',
      'Automated data collection by creating a web scraper to scrape articles on shrimp farming',
    ],
    technologies: ['Python', 'Labelme', 'Web Scraping'],
    type: 'work',
  },
  {
    id: 'datawow',
    company: 'DataWow',
    role: 'Data Project Intern (SMU-X - School)',
    duration: 'Jan 2024 – May 2024',
    description: 'Analytics and recommendation systems development.',
    learnings: [
      'Developed Tableau dashboards for user trends analysis',
      'Built recommendation systems using collaborative/content-based filtering',
      'Delivered strategic insights to stakeholders',
    ],
    technologies: ['Tableau', 'Python', 'Recommendation Systems', 'Pandas'],
    type: 'work',
  },
]

export const projects: Experience[] = [
  {
    id: 'workflow-skills',
    company: 'Personal Project',
    role: 'Developer Workflow Skills',
    duration: '2026',
    description: 'Portable suite of seven workflow skills that helps Claude Code, Codex, and compatible agents plan, implement, debug, explore, design, improve, and set up software projects through resumable, validated workflows.',
    learnings: [
      'Designed seven composable workflows with shared resume, verification, bailout, and delegation guardrails',
      'Added deterministic validation, routing evaluations, and cross-host installation support',
      'Packaged the suite for Claude Code, Codex, and Agent Skills-compatible hosts',
    ],
    technologies: ['JavaScript', 'Shell', 'Python', 'AI Agents', 'Codex', 'Claude Code'],
    type: 'project',
    link: 'https://github.com/Etherea7/workflow-skills',
  },
  {
    id: 'toto-gen-site',
    company: 'Personal Project',
    role: 'Singapore TOTO Explorer',
    duration: 'Side Project',
    description: 'Next.js application for generating and checking Singapore TOTO combinations, exploring historical draw data, and visualizing number statistics.',
    learnings: [
      'Built multiple combination-generation strategies and a checker against historical draws',
      'Added analytics dashboards for number frequency and range distributions',
      'Implemented local generation history and Convex-backed lottery data workflows',
    ],
    technologies: ['Next.js', 'TypeScript', 'React', 'Convex', 'Recharts', 'Tailwind CSS'],
    type: 'project',
    link: 'https://github.com/Etherea7/TotoGenSite',
  },
  {
    id: 'nomura-fyp',
    company: 'Nomura (FYP)',
    role: 'AI Document Parsing Evaluator',
    duration: 'Final Year Project',
    description: 'Agentic system to benchmark financial document parsers with automated evaluation.',
    learnings: [
      'Designed multi-agent architecture using LangGraph to evaluate parsing accuracy and structure',
      'Automated annotation of problem areas in documents using PyMuPDF',
      'Implemented a Docker-based microservices architecture to improve scalability and maintainability',
    ],
    technologies: ['LangGraph', 'Docker', 'Python', 'LLMs', 'DuckDB'],
    type: 'project',
    link: 'https://youtu.be/kGIUnS_0iKA',
  },
  {
    id: 'maritime-rag',
    company: 'A*STAR Collab',
    role: 'LLM for Maritime',
    duration: 'School Project',
    description: 'RAG pipeline for maritime incident diagnostics and analysis.',
    learnings: [
      'Experimented with various classification models including Random Forest and XGBoost to classify risk for maritime news',
      'Scraped and curated maritime news corpus in ChromaDb',
      'Developed RAG pipeline using LangChain and ChromaDB to evaluate maritime incidents and recommend mitigation strategies',
    ],
    technologies: ['LangChain', 'ChromaDb', 'RAG', 'Python'],
    type: 'project',
  },
  {
    id: 'pokemon-arena',
    company: 'Academic Project',
    role: 'Mastering Pokémon Arena',
    duration: 'School Project',
    description: 'Data visualization dashboard for competitive battling analysis.',
    learnings: [
      'Scraped, processed, stored and analyzed10GB+ data from Smogon',
      'Stored data in Amazon RDS for scalability',
      'Built interactive dashboard with Next.js and Chart.js, including a recommendation system',
    ],
    technologies: ['Next.js', 'Python', 'Amazon RDS', 'Data Viz'],
    type: 'project',
    link: 'https://github.com/Etherea7/mastering-the-pokemon-arena',
  },
  {
    id: 'kampuni',
    company: 'Academic Project',
    role: 'Kampuni Web App',
    duration: 'School Project',
    description: 'Chore tracking & expense splitting app for cohabitants.',
    learnings: [
      'Built full-stack app with Vue 3 and Firebase that help groups to track expenses and assign chores',
      'Implemented real-time updates including chat functionality and authentication',
    ],
    technologies: ['Vue 3', 'Firebase', 'Tailwind CSS'],
    type: 'project',
  },
  {
    id: 'sign-language',
    company: 'Research Project',
    role: 'Sign Language to Text Translation',
    duration: 'School Project',
    description: 'Deep learning research exploring models and methodologies to translate sign language videos into natural English sentences using the WLASL dataset.',
    learnings: [
      'Built video-to-text pipeline using PyTorch with MediaPipe for pose keypoint extraction',
      'Explored multiple architectures: TCN, Transformers, ST-GCN, and VideoMAE',
      'Implemented data augmentation and weighted sampling for class imbalance handling',
      'Deployed inference API with FastAPI and Hugging Face pretrained models',
      'Made a frontend with React and Tailwind CSS to showcase the entire pipeline'
    ],
    technologies: ['Python', 'PyTorch', 'TensorFlow', 'MediaPipe', 'FastAPI', 'Hugging Face'],
    type: 'project',
  },
  {
    id: 'airport-delay',
    company: 'Academic Project',
    role: 'Airport Delay Analysis (Big Data)',
    duration: 'School Project',
    description: 'Cloud-native big data analytics pipeline analyzing airline operational data to identify delay patterns and assess airport ground operation efficiency.',
    learnings: [
      'Designed ETL pipeline using AWS Glue for large-scale data transformation',
      'Queried flight data at scale with Amazon Athena on S3',
      'Built predictive models for delay forecasting using Amazon SageMaker',
      'Created interactive BI dashboards with Amazon QuickSight for stakeholder insights',
      'Performed cascade rate analysis and airport benchmarking across multiple metrics',
    ],
    technologies: ['AWS S3', 'AWS Glue', 'Amazon Athena', 'Amazon SageMaker', 'Amazon QuickSight', 'Python'],
    type: 'project',
  },
  {
    id: 'leave-management',
    company: 'Academic Project',
    role: 'Leave/WFH Request Management System',
    duration: 'School Project',
    description: 'Full-stack web application for managing employee leave and WFH requests, built with agile scrum methodology across 4 sprints.',
    learnings: [
      'Built full-stack application with Next.js, TypeScript, and Supabase',
      'Implemented database schema and ORM layer with Prisma and PostgreSQL',
      'Set up CI/CD pipeline using GitHub Actions with automated testing and Vercel deployment',
      'Integrated SonarQube for automated code quality scanning and refactoring',
      'Managed sprints and backlog using Jira with Planning Poker estimation',
    ],
    technologies: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Prisma', 'Vercel', 'GitHub Actions', 'SonarQube', 'Jira'],
    type: 'project',
  },
  {
    id: 'yapper',
    company: 'Academic Project',
    role: 'Yapper (Twitter/X Clone)',
    duration: 'School Project',
    description: 'Microservices architecture social media platform with AI-powered content moderation, featuring services built in multiple programming languages.',
    learnings: [
      'Designed microservices architecture with independent services in Node.js/Express and Python',
      'Implemented async communication between services using RabbitMQ message queuing',
      'Set up Kong API Gateway for centralized routing, rate limiting, and request management',
      'Integrated Auth0 for authentication and Hugging Face DistilBERT for content moderation',
      'Used Minio (S3-compatible) for object storage and Docker for containerization',
    ],
    technologies: ['Node.js', 'Express', 'Go', 'Docker', 'RabbitMQ', 'Kong', 'Minio', 'Auth0', 'Hugging Face'],
    type: 'project',
  },
  {
    id: 'bible-study-scribby',
    company: 'Personal Project',
    role: 'Bible Study Scribby',
    duration: 'Side Project',
    description: 'AI-enhanced expository Bible study editor that helps users craft study guides with multi-provider LLM support, rich text editing, and client-side persistence.',
    learnings: [
      'Built AI-powered study generation with multi-provider LLM orchestration (OpenRouter, Anthropic, Google) and automatic fallback',
      'Used IndexedDB (Dexie.js) for client-side persistence of studies, history, and user preferences',
      'Made an AI-assisted bible study editor to edit or generate questions and study guides'
    ],
    technologies: ['React', 'FastAPI', 'TypeScript', 'Tailwind CSS', 'IndexedDB', 'LLMs'],
    type: 'project',
    link: 'https://bible-study-scribby.vercel.app',
  },
  {
    id: 'kingdom-connect',
    company: 'Personal Project',
    role: 'Kingdom Connect',
    duration: 'Side Project',
    description: 'Christian marketplace fellowship directory platform connecting believers in professional environments through fellowships, events, ministries, and resources.',
    learnings: [
      'Built full-stack directory platform with Next.js 15 App Router and Supabase for auth, database, and storage',
      'Implemented geolocation-based fellowship search using Haversine formula with interactive Leaflet maps',
      'Designed role-based permission system for super admins, ministry leaders, and fellowship leaders',
      'Created multi-step forms with React Hook Form + Zod validation and SWR data fetching with infinite scroll',
      'Built admin dashboard with approval workflows for fellowships, speakers, and account requests with notifications',
    ],
    technologies: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS', 'Leaflet'],
    type: 'project',
    link: 'https://kingdomconnect.sg',
  },
]

export const skills = {
  languages: ['Python', 'JavaScript', 'TypeScript', 'HTML/CSS', 'SQL', 'PHP', 'R'],
  frameworks: ['Vue 3', 'Nuxt', 'React', 'Next.js', 'Tailwind'],
  data: ['Pandas', 'Tableau', 'Power BI', 'Excel', 'DuckDB', 'SQLite', 'PostgreSQL'],
  ai: ['LangChain', 'LangGraph', 'PyTorch', 'TensorFlow', 'LLMs', 'RAG', 'MCP', 'Ollama',],
  tools: ['Git', 'Docker', 'AWS', 'Firebase', 'Supabase', 'Claude Code'],
}

export const interests: Interest[] = [
  {
    id: 'gaming',
    name: 'Gaming',
    icon: 'ph:game-controller-duotone',
    description: 'From competitive FPS and MOBAs to immersive RPGs, sandbox games and roguelikes',
    details: ['Valorant', 'League of Legends', 'Terraria', 'Teamfight Tactics'],
  },
  {
    id: 'anime',
    name: 'Shows',
    icon: 'ph:television-duotone',
    description: 'Shows that I am watching or watched recently',
    details: ['One Piece', 'Dynamite Kiss', 'Can this love be translated?',],
  },
  {
    id: 'music',
    name: 'Music',
    icon: 'ph:music-notes-duotone',
    description: 'K-pop, J-pop, and electronic music lover',
    details: ['GFRIEND', 'Zedd', 'YOASOBI','Gen 3 K-pop'],
  },
  {
    id: 'tech',
    name: 'Tech & Gadgets',
    icon: 'ph:cpu-duotone',
    description: 'AI Research, mechanical keyboards, and new tech exploration',
    details: ['Anthropic', 'Manus', 'Home lab projects',],
  },
  {
    id: 'fitness',
    name: 'Running & Fitness',
    icon: 'ph:barbell-duotone',
    description: 'Recently started running and enjoying the process of building consistency and endurance.',
    details: ['Running', 'Table Tennis', 'Cycling', 'Gym'],
  },
]
