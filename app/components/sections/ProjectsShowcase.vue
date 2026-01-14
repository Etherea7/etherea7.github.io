<script setup lang="ts">
interface Project {
  id: string
  title: string
  description: string
  longDescription: string
  technologies: string[]
  github?: string
  demo?: string
  featured: boolean
  size: 'sm' | 'md' | 'lg' | 'xl'
}

const projects: Project[] = [
  {
    id: 'pokemon-arena',
    title: 'Mastering the Pokemon Arena',
    description: 'ML-powered Pokemon battle prediction and team optimization system.',
    longDescription: 'Built a comprehensive machine learning system to predict Pokemon battle outcomes and suggest optimal team compositions. Features include battle simulation, win rate prediction, and strategic team building recommendations.',
    technologies: ['TypeScript', 'Python', 'XGBoost', 'React', 'FastAPI'],
    github: 'https://github.com/Etherea7/mastering-the-pokemon-arena',
    featured: true,
    size: 'xl',
  },
  {
    id: 'totogensite',
    title: 'TotoGenSite',
    description: 'Modern web application built with Next.js for content generation.',
    longDescription: 'A full-stack Next.js application leveraging modern web technologies for dynamic content generation and management.',
    technologies: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS'],
    github: 'https://github.com/Etherea7/TotoGenSite',
    featured: true,
    size: 'lg',
  },
  {
    id: 'customer-churn',
    title: 'Customer Churn Prediction',
    description: 'End-to-end ML pipeline achieving 91% AUC-ROC for churn prediction.',
    longDescription: 'Developed a production-ready machine learning pipeline for predicting customer churn. Includes feature engineering, model training, hyperparameter tuning, and deployment considerations.',
    technologies: ['Python', 'Scikit-learn', 'XGBoost', 'Pandas', 'Streamlit'],
    featured: false,
    size: 'md',
  },
  {
    id: 'nlp-sentiment',
    title: 'NLP Sentiment Analyzer',
    description: 'Deep learning model for sentiment analysis of product reviews.',
    longDescription: 'Built a transformer-based sentiment analysis model trained on product reviews. Achieves state-of-the-art accuracy on benchmark datasets.',
    technologies: ['Python', 'PyTorch', 'Transformers', 'NLP'],
    featured: false,
    size: 'md',
  },
  {
    id: 'data-pipeline',
    title: 'Automated Data Pipeline',
    description: 'Scalable ETL pipeline processing millions of records daily.',
    longDescription: 'Designed and implemented a robust data pipeline using Apache Airflow for orchestration. Handles data ingestion, transformation, and loading into data warehouse.',
    technologies: ['Python', 'Airflow', 'Spark', 'AWS', 'PostgreSQL'],
    featured: false,
    size: 'lg',
  },
]

const selectedProject = ref<Project | null>(null)

const openProject = (project: Project) => {
  selectedProject.value = project
}

const closeProject = () => {
  selectedProject.value = null
}

onMounted(() => {
  if (import.meta.client) {
    const { staggerCards } = useScrollAnimations()
    staggerCards('#projects-grid', '.project-card')
  }
})
</script>

<template>
  <section id="projects" class="py-24 px-6 bg-cream-100">
    <div class="max-w-7xl mx-auto">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <span class="font-pixel text-sm text-sage-400 block mb-2">
          {{ '<projects>' }}
        </span>
...
        <span class="font-pixel text-sm text-sage-400">
          {{ '</projects>' }}
        </span>
      </div>
    </div>

    <!-- Project Detail Modal -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition-opacity duration-300"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition-opacity duration-200"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="selectedProject"
          class="fixed inset-0 z-50 flex items-center justify-center p-6 bg-charcoal/50 backdrop-blur-sm"
          @click="closeProject"
        >
          <div
            class="bg-white rounded-3xl max-w-2xl w-full max-h-[80vh] overflow-auto p-8 shadow-2xl"
            @click.stop
          >
            <!-- Modal Header -->
            <div class="flex items-start justify-between mb-6">
              <div>
                <h3 class="font-display font-bold text-2xl text-charcoal">
                  {{ selectedProject.title }}
                </h3>
              </div>
              <button
                @click="closeProject"
                class="p-2 rounded-full bg-cream-100 hover:bg-cream-200 transition-colors"
              >
                <Icon name="ph:x" class="w-5 h-5 text-slate" />
              </button>
            </div>

            <!-- Description -->
            <p class="font-display text-slate mb-6">
              {{ selectedProject.longDescription }}
            </p>

            <!-- Technologies -->
            <div class="mb-6">
              <h4 class="font-display font-medium text-sm text-charcoal mb-2">
                Technologies Used:
              </h4>
              <div class="flex flex-wrap gap-2">
                <TechBadge
                  v-for="tech in selectedProject.technologies"
                  :key="tech"
                  :tech="tech"
                  size="md"
                />
              </div>
            </div>

            <!-- Links -->
            <div class="flex gap-4">
              <a
                v-if="selectedProject.github"
                :href="selectedProject.github"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-charcoal text-white font-display text-sm hover:bg-charcoal/90 transition-colors"
              >
                <Icon name="ph:github-logo" class="w-5 h-5" />
                View on GitHub
              </a>
              <a
                v-if="selectedProject.demo"
                :href="selectedProject.demo"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sage-400 text-white font-display text-sm hover:bg-sage-500 transition-colors"
              >
                <Icon name="ph:arrow-square-out" class="w-5 h-5" />
                Live Demo
              </a>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>
