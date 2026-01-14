<script setup lang="ts">
interface Experience {
  id: string
  company: string
  role: string
  duration: string
  description: string
  learnings: string[]
  technologies: string[]
  size: 'sm' | 'md' | 'lg' | 'xl'
}

const experiences: Experience[] = [
  {
    id: 'bytedance',
    company: 'ByteDance',
    role: 'Data Analyst/Engineer Intern',
    duration: 'May 2024 - Aug 2024',
    description: 'Worked on data pipeline optimization and analytics for TikTok\'s content moderation systems.',
    learnings: [
      'Built and optimized ETL pipelines processing millions of records daily',
      'Developed dashboards and reports for stakeholder decision-making',
      'Collaborated with cross-functional teams across different time zones',
    ],
    technologies: ['Python', 'SQL', 'Spark', 'Airflow', 'Hive'],
    size: 'xl',
  },
  {
    id: 'imda',
    company: 'IMDA',
    role: 'Data Analyst Intern',
    duration: 'Jan 2024 - Apr 2024',
    description: 'Contributed to Singapore\'s digital transformation initiatives through data analysis and insights.',
    learnings: [
      'Analyzed large datasets to identify trends in digital adoption',
      'Created automated reporting systems for government stakeholders',
      'Applied statistical methods for policy impact assessment',
    ],
    technologies: ['Python', 'SQL', 'Tableau', 'Excel'],
    size: 'lg',
  },
  {
    id: 'hp',
    company: 'HP Inc',
    role: 'Data Analyst Intern',
    duration: 'May 2023 - Aug 2023',
    description: 'Supported supply chain analytics and business intelligence initiatives.',
    learnings: [
      'Developed predictive models for inventory optimization',
      'Automated data extraction and transformation processes',
      'Presented insights to senior management',
    ],
    technologies: ['Python', 'SQL', 'Power BI', 'SAP'],
    size: 'md',
  },
  {
    id: 'nus-alset',
    company: 'NUS ALSET',
    role: 'AI Researcher Intern',
    duration: 'Jan 2023 - Apr 2023',
    description: 'Conducted research on AI applications in education at the Adaptive Learning and Smart Education Technologies lab.',
    learnings: [
      'Implemented NLP models for educational content analysis',
      'Contributed to research papers on adaptive learning systems',
      'Explored cutting-edge AI/ML techniques for education tech',
    ],
    technologies: ['Python', 'TensorFlow', 'PyTorch', 'NLP', 'LangChain'],
    size: 'lg',
  },
]

const expandedId = ref<string | null>(null)

const toggleExpand = (id: string) => {
  expandedId.value = expandedId.value === id ? null : id
}

onMounted(() => {
  if (import.meta.client) {
    const { staggerCards } = useScrollAnimations()
    staggerCards('#experience-grid', '.experience-card')
  }
})
</script>

<template>
  <section id="experience" class="py-24 px-6">
    <div class="max-w-7xl mx-auto">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <span class="font-pixel text-sm text-sage-400 block mb-2">
          {{ '<experience>' }}
        </span>
...
        <span class="font-pixel text-sm text-sage-400">
          {{ '</experience>' }}
        </span>
      </div>
    </div>
  </section>
</template>
