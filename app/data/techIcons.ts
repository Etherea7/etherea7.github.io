export interface TechIconMapping {
  name: string
  icon: string
  color: string
}

export const techIcons: Record<string, TechIconMapping> = {
  // Languages
  'Python': {
    name: 'Python',
    icon: 'logos:python',
    color: 'text-blue-400',
  },
  'JavaScript': {
    name: 'JavaScript',
    icon: 'logos:javascript',
    color: 'text-yellow-400',
  },
  'TypeScript': {
    name: 'TypeScript',
    icon: 'logos:typescript-icon',
    color: 'text-blue-500',
  },
  'SQL': {
    name: 'SQL',
    icon: 'vscode-icons:file-type-sql',
    color: 'text-orange-400',
  },
  'HTML/CSS': {
    name: 'HTML/CSS',
    icon: 'logos:html-5',
    color: 'text-orange-500',
  },
  'R': {
    name: 'R',
    icon: 'logos:r-lang',
    color: 'text-blue-600',
  },
  'PHP': {
    name: 'PHP',
    icon: 'logos:php',
    color: 'text-indigo-400',
  },
  'VBA': {
    name: 'VBA',
    icon: 'vscode-icons:file-type-vba',
    color: 'text-green-600',
  },

  // Frameworks & Libraries
  'Vue 3': {
    name: 'Vue 3',
    icon: 'logos:vue',
    color: 'text-green-400',
  },
  'Nuxt': {
    name: 'Nuxt',
    icon: 'logos:nuxt-icon',
    color: 'text-green-500',
  },
  'React': {
    name: 'React',
    icon: 'logos:react',
    color: 'text-cyan-400',
  },
  'Next.js': {
    name: 'Next.js',
    icon: 'logos:nextjs-icon',
    color: 'text-white',
  },
  'Tailwind': {
    name: 'Tailwind CSS',
    icon: 'logos:tailwindcss-icon',
    color: 'text-cyan-400',
  },
  'Tailwind CSS': {
    name: 'Tailwind CSS',
    icon: 'logos:tailwindcss-icon',
    color: 'text-cyan-400',
  },

  // AI/ML
  'LangChain': {
    name: 'LangChain',
    icon: 'simple-icons:langchain',
    color: 'text-green-400',
  },
  'LangGraph': {
    name: 'LangGraph',
    icon: 'simple-icons:langchain',
    color: 'text-green-500',
  },
  'PyTorch': {
    name: 'PyTorch',
    icon: 'logos:pytorch-icon',
    color: 'text-orange-500',
  },
  'TensorFlow': {
    name: 'TensorFlow',
    icon: 'logos:tensorflow',
    color: 'text-orange-400',
  },
  'LLMs': {
    name: 'LLMs',
    icon: 'ph:brain-duotone',
    color: 'text-purple-400',
  },
  'LLM': {
    name: 'LLM',
    icon: 'ph:brain-duotone',
    color: 'text-purple-400',
  },
  'RAG': {
    name: 'RAG',
    icon: 'ph:database-duotone',
    color: 'text-blue-400',
  },
  'GenAI': {
    name: 'GenAI',
    icon: 'ph:sparkle-duotone',
    color: 'text-violet-400',
  },
  'ChromaDb': {
    name: 'ChromaDB',
    icon: 'ph:database-duotone',
    color: 'text-amber-400',
  },

  // Data Tools
  'Pandas': {
    name: 'Pandas',
    icon: 'simple-icons:pandas',
    color: 'text-blue-600',
  },
  'Spark': {
    name: 'Apache Spark',
    icon: 'logos:apache-spark',
    color: 'text-orange-400',
  },
  'Tableau': {
    name: 'Tableau',
    icon: 'logos:tableau-icon',
    color: 'text-blue-500',
  },
  'Power BI': {
    name: 'Power BI',
    icon: 'simple-icons:powerbi',
    color: 'text-yellow-500',
  },
  'Excel': {
    name: 'Excel',
    icon: 'vscode-icons:file-type-excel',
    color: 'text-green-600',
  },
  'Adobe Analytics': {
    name: 'Adobe Analytics',
    icon: 'logos:adobe',
    color: 'text-red-500',
  },
  'Data Viz': {
    name: 'Data Visualization',
    icon: 'ph:chart-bar-duotone',
    color: 'text-cyan-400',
  },
  'Recommendation Systems': {
    name: 'Recommendation Systems',
    icon: 'ph:graph-duotone',
    color: 'text-purple-400',
  },

  // DevOps & Tools
  'Git': {
    name: 'Git',
    icon: 'logos:git-icon',
    color: 'text-orange-500',
  },
  'Docker': {
    name: 'Docker',
    icon: 'logos:docker-icon',
    color: 'text-blue-400',
  },
  'AWS': {
    name: 'AWS',
    icon: 'logos:aws',
    color: 'text-yellow-500',
  },
  'Amazon RDS': {
    name: 'Amazon RDS',
    icon: 'logos:aws-rds',
    color: 'text-blue-500',
  },
  'Firebase': {
    name: 'Firebase',
    icon: 'logos:firebase',
    color: 'text-yellow-400',
  },
  'Supabase': {
    name: 'Supabase',
    icon: 'logos:supabase-icon',
    color: 'text-green-400',
  },
  'Asana': {
    name: 'Asana',
    icon: 'logos:asana-icon',
    color: 'text-red-400',
  },

  // AI/ML Tools
  'MediaPipe': {
    name: 'MediaPipe',
    icon: 'simple-icons:google',
    color: 'text-blue-400',
  },
  'T5': {
    name: 'T5',
    icon: 'ph:brain-duotone',
    color: 'text-orange-400',
  },
  'FastAPI': {
    name: 'FastAPI',
    icon: 'simple-icons:fastapi',
    color: 'text-teal-400',
  },
  'Hugging Face': {
    name: 'Hugging Face',
    icon: 'simple-icons:huggingface',
    color: 'text-yellow-400',
  },
  'MCP': {
    name: 'MCP',
    icon: 'ph:plugs-connected-duotone',
    color: 'text-green-400',
  },
  'Ollama': {
    name: 'Ollama',
    icon: 'ph:robot-duotone',
    color: 'text-white',
  },
  'Claude Code': {
    name: 'Claude Code',
    icon: 'ph:terminal-duotone',
    color: 'text-orange-400',
  },

  // AWS Services
  'AWS S3': {
    name: 'AWS S3',
    icon: 'logos:aws-s3',
    color: 'text-green-500',
  },
  'AWS Glue': {
    name: 'AWS Glue',
    icon: 'logos:aws',
    color: 'text-purple-400',
  },
  'Amazon Athena': {
    name: 'Amazon Athena',
    icon: 'logos:aws',
    color: 'text-purple-500',
  },
  'Amazon SageMaker': {
    name: 'Amazon SageMaker',
    icon: 'logos:aws',
    color: 'text-green-400',
  },
  'Amazon QuickSight': {
    name: 'Amazon QuickSight',
    icon: 'logos:aws',
    color: 'text-blue-300',
  },

  // Databases & ORMs
  'PostgreSQL': {
    name: 'PostgreSQL',
    icon: 'logos:postgresql',
    color: 'text-blue-400',
  },
  'Prisma': {
    name: 'Prisma',
    icon: 'simple-icons:prisma',
    color: 'text-white',
  },
  'DuckDB': {
    name: 'DuckDB',
    icon: 'ph:database-duotone',
    color: 'text-yellow-500',
  },
  'SQLite': {
    name: 'SQLite',
    icon: 'simple-icons:sqlite',
    color: 'text-blue-400',
  },

  // DevOps & Infrastructure
  'Vercel': {
    name: 'Vercel',
    icon: 'logos:vercel-icon',
    color: 'text-white',
  },
  'GitHub Actions': {
    name: 'GitHub Actions',
    icon: 'simple-icons:githubactions',
    color: 'text-blue-400',
  },
  'SonarQube': {
    name: 'SonarQube',
    icon: 'simple-icons:sonarqube',
    color: 'text-blue-500',
  },
  'Jira': {
    name: 'Jira',
    icon: 'logos:jira',
    color: 'text-blue-500',
  },

  // Backend Frameworks & Tools
  'Node.js': {
    name: 'Node.js',
    icon: 'logos:nodejs-icon',
    color: 'text-green-500',
  },
  'Express': {
    name: 'Express',
    icon: 'simple-icons:express',
    color: 'text-white',
  },
  'Go': {
    name: 'Go',
    icon: 'logos:go',
    color: 'text-cyan-400',
  },

  // Messaging & API Gateways
  'RabbitMQ': {
    name: 'RabbitMQ',
    icon: 'simple-icons:rabbitmq',
    color: 'text-orange-400',
  },
  'Kong': {
    name: 'Kong',
    icon: 'ph:globe-duotone',
    color: 'text-blue-400',
  },
  'Minio': {
    name: 'Minio',
    icon: 'simple-icons:minio',
    color: 'text-red-400',
  },
  'Auth0': {
    name: 'Auth0',
    icon: 'simple-icons:auth0',
    color: 'text-orange-500',
  },

  // Mapping & Storage
  'IndexedDB': {
    name: 'IndexedDB',
    icon: 'ph:hard-drives-duotone',
    color: 'text-orange-400',
  },
  'Leaflet': {
    name: 'Leaflet',
    icon: 'simple-icons:leaflet',
    color: 'text-green-500',
  },

  // Other
  'Web Scraping': {
    name: 'Web Scraping',
    icon: 'ph:globe-duotone',
    color: 'text-cyan-400',
  },
  'Labelme': {
    name: 'Labelme',
    icon: 'ph:tag-duotone',
    color: 'text-blue-400',
  },
}

// Default icon for unknown technologies
export const defaultTechIcon: TechIconMapping = {
  name: 'Unknown',
  icon: 'ph:code',
  color: 'text-terminal-text-muted',
}

// Get tech icon mapping, with fallback
export function getTechIcon(techName: string): TechIconMapping {
  return techIcons[techName] || { ...defaultTechIcon, name: techName }
}

// Get all unique tech names
export function getAllTechNames(): string[] {
  return Object.keys(techIcons)
}
