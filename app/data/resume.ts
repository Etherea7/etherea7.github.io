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
    role: 'Data Project Intern',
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
    duration: 'Research Project',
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
]

export const skills = {
  languages: ['Python', 'JavaScript', 'TypeScript', 'HTML/CSS', 'SQL', 'PHP', 'R'],
  frameworks: ['Vue 3', 'Nuxt', 'React', 'Next.js', 'Tailwind'],
  data: ['Pandas', 'Spark', 'Tableau', 'Power BI'],
  ai: ['LangChain', 'LangGraph', 'PyTorch', 'TensorFlow', 'LLMs', 'RAG'],
  tools: ['Git', 'Docker', 'AWS', 'Firebase', 'Supabase'],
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
