<script setup lang="ts">
interface SkillCategory {
  name: string
  icon: string
  skills: string[]
}

const skillCategories: SkillCategory[] = [
  {
    name: 'Languages',
    icon: 'ph:code',
    skills: ['Python', 'SQL', 'TypeScript', 'JavaScript'],
  },
  {
    name: 'ML/AI',
    icon: 'ph:brain',
    skills: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'XGBoost', 'LangChain', 'NLP'],
  },
  {
    name: 'Data',
    icon: 'ph:database',
    skills: ['Pandas', 'Spark', 'dbt', 'Airflow', 'PostgreSQL', 'MongoDB'],
  },
  {
    name: 'Cloud & DevOps',
    icon: 'ph:cloud',
    skills: ['AWS', 'GCP', 'Docker', 'Git', 'Linux'],
  },
  {
    name: 'Web Development',
    icon: 'ph:globe',
    skills: ['Next.js', 'Nuxt.js', 'React', 'Vue', 'FastAPI', 'Flask'],
  },
  {
    name: 'Tools',
    icon: 'ph:wrench',
    skills: ['Jupyter', 'Tableau', 'Power BI', 'Streamlit'],
  },
]

onMounted(() => {
  if (import.meta.client) {
    const { staggerCards } = useScrollAnimations()
    staggerCards('#skills-grid', '.skill-card')
  }
})
</script>

<template>
  <section id="skills" class="py-24 px-6">
    <div class="max-w-7xl mx-auto">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <span class="font-pixel text-sm text-sage-400 block mb-2">
          {{ '<skills>' }}
        </span>
...
        <span class="font-pixel text-sm text-sage-400">
          {{ '</skills>' }}
        </span>
      </div>
    </div>
  </section>
</template>
