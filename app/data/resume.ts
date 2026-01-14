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

export interface Social {
    name: string
    url: string
    icon: string
}

export const profile = {
    name: 'Emmanuel Justin Koh',
    title: 'AI/ML Engineer & Data Enthusiast',
    email: 'emmanuelkoh.2022@scis.smu.edu.sg',
    phone: '+65 [removed]',
    location: 'Singapore',
    about: 'Information Systems student at SMU majoring in Data Science Analytics. Passionate about GenAI, Data Engineering, and building impactful web applications.',
    socials: [
        { name: 'LinkedIn', url: 'https://linkedin.com/in/emmanueljkoh', icon: 'uil:linkedin' },
        { name: 'GitHub', url: 'https://github.com', icon: 'uil:github' }, // Placeholder, user can update
        { name: 'Email', url: 'mailto:emmanuelkoh.2022@scis.smu.edu.sg', icon: 'uil:envelope' }
    ]
}

export const experiences: Experience[] = [
    {
        id: 'cpf',
        company: 'CPF Board',
        role: 'GenAI & Customer Engagement Intern',
        duration: 'Present',
        description: 'Current position. Working on Generative AI solutions for customer engagement.',
        learnings: [],
        technologies: ['GenAI', 'LLM'],
        type: 'work'
    },
    {
        id: 'attribute-data',
        company: 'Attribute Data',
        role: 'Data Intern',
        duration: 'Jan 2025 – Jun 2025',
        description: 'Maintained dashboards and automated reporting workflows.',
        learnings: [
            'Maintained and improved dashboards using Tableau, Adobe Analytics, and Excel',
            'Led team adoption of Asana for project management',
            'Automated data processing with VBA scripts to generate slides/docs'
        ],
        technologies: ['Tableau', 'Adobe Analytics', 'Excel', 'VBA', 'Asana'],
        type: 'work'
    },
    {
        id: 'growntech',
        company: 'Growntech',
        role: 'Data Intern',
        duration: 'Jul 2024 – Sep 2024',
        description: 'Computer vision and data collection for aquaculture.',
        learnings: [
            'Prepared labeled image datasets using Labelme',
            'Automated data collection scraping articles on shrimp farming'
        ],
        technologies: ['Python', 'Labelme', 'Web Scraping'],
        type: 'work'
    },
    {
        id: 'datawow',
        company: 'DataWow',
        role: 'Data Project Intern',
        duration: 'Jan 2024 – May 2024',
        description: 'Analytics and recommendation systems.',
        learnings: [
            'Developed Tableau dashboards for user trends',
            'Built recommendation systems using collaborative/content-based filtering',
            'Delivered strategic insights to stakeholders'
        ],
        technologies: ['Tableau', 'Python', 'Recommendation Systems'],
        type: 'work'
    }
]

export const projects: Experience[] = [
    {
        id: 'nomura-fyp',
        company: 'Nomura (FYP)',
        role: 'AI Document Parsing Evaluator',
        duration: 'Final Year Project',
        description: 'Agentic system to benchmark financial document parsers.',
        learnings: [
            'Designed multi-agent architecture using LangGraph',
            'Automated evaluation of parsing accuracy and structure',
            'Reduced document checking time from hours to minutes'
        ],
        technologies: ['LangGraph', 'Docker', 'Python', 'LLMs'],
        type: 'project'
    },
    {
        id: 'maritime-rag',
        company: 'A*STAR Collab',
        role: 'LLM for Maritime',
        duration: 'Research Project',
        description: 'RAG pipeline for maritime incident diagnostics.',
        learnings: [
            'Developed RAG pipeline using LangChain',
            'Curated maritime news corpus in ChromaDb',
            'Implemented AI agents for diagnostics'
        ],
        technologies: ['LangChain', 'ChromaDb', 'RAG', 'Python'],
        type: 'project'
    },
    {
        id: 'pokemon-arena',
        company: 'Academic Project',
        role: 'Mastering Pokémon Arena',
        duration: 'School Project',
        description: 'Data visualization dashboard for competitive battling.',
        learnings: [
            'Scraped 10GB+ data from Smogon',
            'Stored data in Amazon RDS',
            'Built dashboard with Next.js'
        ],
        technologies: ['Next.js', 'Python', 'Amazon RDS', 'Data Viz'],
        type: 'project'
    },
    {
        id: 'kampuni',
        company: 'Academic Project',
        role: 'Kampuni Web App',
        duration: 'School Project',
        description: 'Chore tracking & expense splitting app for cohabitants.',
        learnings: [
            'Built full-stack app with Vue 3 and Firebase',
            'Implemented real-time updates and auth'
        ],
        technologies: ['Vue 3', 'Firebase', 'Tailwind CSS'],
        type: 'project'
    }
]

export const skills = {
    languages: ['Python', 'JavaScript', 'HTML/CSS', 'SQL', 'PHP', 'R'],
    frameworks: ['Vue 3', 'Nuxt', 'React', 'Next.js', 'Tailwind'],
    data: ['Pandas', 'Spark', 'Tableau', 'Power BI'],
    ai: ['LangChain', 'PyTorch', 'TensorFlow', 'LLMs', 'RAG'],
    tools: ['Git', 'Docker', 'AWS', 'Firebase', 'Supabase']
}
