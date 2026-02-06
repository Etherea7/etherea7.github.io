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
    id: 'cpf',
    company: 'CPF Board',
    role: 'GenAI & Customer Engagement Intern',
    duration: 'Present',
    description: 'Working on Generative AI solutions for customer engagement and service optimization.',
    learnings: [
      'Developing GenAI-powered customer service tools',
      'Building LLM-based document processing pipelines',
      'Implementing conversational AI interfaces',
    ],
    technologies: ['GenAI', 'LLMs', 'Python', 'LangChain'],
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
    technologies: ['Tableau', 'Adobe Analytics', 'Excel', 'VBA', 'Asana'],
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
      'Automated data collection by scraping articles on shrimp farming',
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
    technologies: ['Tableau', 'Python', 'Recommendation Systems'],
    type: 'work',
  },
]

export const projects: Experience[] = [
  {
    id: 'nomura-fyp',
    company: 'Nomura (FYP)',
    role: 'AI Document Parsing Evaluator',
    duration: 'Final Year Project',
    description: 'Agentic system to benchmark financial document parsers with automated evaluation.',
    learnings: [
      'Designed multi-agent architecture using LangGraph',
      'Automated evaluation of parsing accuracy and structure',
      'Reduced document checking time from hours to minutes',
    ],
    technologies: ['LangGraph', 'Docker', 'Python', 'LLMs'],
    type: 'project',
    link: 'https://github.com/Etherea7',
  },
  {
    id: 'maritime-rag',
    company: 'A*STAR Collab',
    role: 'LLM for Maritime',
    duration: 'School Project',
    description: 'RAG pipeline for maritime incident diagnostics and analysis.',
    learnings: [
      'Developed RAG pipeline using LangChain',
      'Curated maritime news corpus in ChromaDb',
      'Implemented AI agents for diagnostics',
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
      'Scraped 10GB+ data from Smogon',
      'Stored data in Amazon RDS for scalability',
      'Built interactive dashboard with Next.js',
    ],
    technologies: ['Next.js', 'Python', 'Amazon RDS', 'Data Viz'],
    type: 'project',
    link: 'https://github.com/Etherea7',
  },
  {
    id: 'kampuni',
    company: 'Academic Project',
    role: 'Kampuni Web App',
    duration: 'School Project',
    description: 'Chore tracking & expense splitting app for cohabitants.',
    learnings: [
      'Built full-stack app with Vue 3 and Firebase',
      'Implemented real-time updates and authentication',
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
      'Fine-tuned T5 model for gloss-to-sentence construction achieving BLEU-4 of 0.34',
      'Implemented data augmentation and weighted sampling for class imbalance handling',
      'Deployed inference API with FastAPI and Hugging Face pretrained models',
    ],
    technologies: ['Python', 'PyTorch', 'TensorFlow', 'MediaPipe', 'T5', 'FastAPI', 'Hugging Face'],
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
      'Achieved ~90% test coverage through unit, integration, and E2E testing strategies',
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
      'Designed microservices architecture with independent services in Node.js/Express and Go',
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
      'Implemented workspace editor with split-view layout, drag-and-drop sections, and TipTap rich text editing',
      'Used IndexedDB (Dexie.js) for client-side persistence of studies, history, and user preferences',
      'Created notes-guided AI generation with relevance validation before question drafting',
      'Integrated floating toolbar for contextual AI actions (rephrase, explain, cross-reference)',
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
      'Built admin dashboard with approval workflows for fellowships, speakers, and account requests',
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
    description: 'From competitive FPS to immersive RPGs and souls-likes',
    details: ['Valorant', 'Elden Ring', 'Hollow Knight', 'Hades'],
  },
  {
    id: 'anime',
    name: 'Anime & Manga',
    icon: 'ph:television-duotone',
    description: 'Shounen, isekai, and slice of life enthusiast',
    details: ['One Piece', 'Jujutsu Kaisen', 'Frieren', 'Chainsaw Man'],
  },
  {
    id: 'music',
    name: 'Music',
    icon: 'ph:music-notes-duotone',
    description: 'J-pop, lo-fi beats, and electronic music lover',
    details: ['YOASOBI', 'Porter Robinson', 'Nujabes', 'Lo-fi hip hop'],
  },
  {
    id: 'tech',
    name: 'Tech & Gadgets',
    icon: 'ph:cpu-duotone',
    description: 'PC building, mechanical keyboards, and new tech exploration',
    details: ['Custom keyboards', 'Home lab projects', 'Smart home automation'],
  },
  {
    id: 'fitness',
    name: 'Fitness',
    icon: 'ph:barbell-duotone',
    description: 'Gym enthusiast focusing on strength training',
    details: ['Weightlifting', 'Calisthenics', 'Morning workouts'],
  },
]
