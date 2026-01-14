<script setup lang="ts">
interface Props {
  tech: string
  size?: 'sm' | 'md'
}

const props = withDefaults(defineProps<Props>(), {
  size: 'sm',
})

const { isProfessional } = useMode()

// Map of tech to colors (optional customization)
const techColors: Record<string, string> = {
  Python: 'bg-blue-100 text-blue-700',
  TypeScript: 'bg-blue-100 text-blue-600',
  JavaScript: 'bg-yellow-100 text-yellow-700',
  SQL: 'bg-orange-100 text-orange-600',
  'Next.js': 'bg-gray-100 text-gray-800',
  'Nuxt.js': 'bg-green-100 text-green-700',
  Vue: 'bg-emerald-100 text-emerald-600',
  React: 'bg-cyan-100 text-cyan-600',
  TensorFlow: 'bg-orange-100 text-orange-600',
  PyTorch: 'bg-red-100 text-red-600',
  AWS: 'bg-amber-100 text-amber-700',
  GCP: 'bg-blue-100 text-blue-600',
  Docker: 'bg-sky-100 text-sky-600',
  Pandas: 'bg-purple-100 text-purple-600',
  Spark: 'bg-orange-100 text-orange-600',
  dbt: 'bg-orange-100 text-orange-500',
  Airflow: 'bg-teal-100 text-teal-600',
  LangChain: 'bg-emerald-100 text-emerald-600',
  'Scikit-learn': 'bg-amber-100 text-amber-600',
  PostgreSQL: 'bg-blue-100 text-blue-700',
  MongoDB: 'bg-green-100 text-green-700',
  Git: 'bg-orange-100 text-orange-600',
  Linux: 'bg-gray-100 text-gray-700',
  Jupyter: 'bg-orange-100 text-orange-500',
  FastAPI: 'bg-teal-100 text-teal-600',
  Flask: 'bg-gray-100 text-gray-700',
  XGBoost: 'bg-blue-100 text-blue-600',
  Streamlit: 'bg-red-100 text-red-500',
}

const colorClass = computed(() => {
  if (techColors[props.tech]) {
    return techColors[props.tech]
  }
  // Default colors based on mode
  return isProfessional.value
    ? 'bg-sage-100 text-sage-600'
    : 'bg-turquoise-300/20 text-turquoise-500'
})

const sizeClass = computed(() =>
  props.size === 'sm' ? 'text-xs px-2 py-1' : 'text-sm px-3 py-1.5'
)
</script>

<template>
  <span
    :class="[
      'inline-flex items-center font-mono rounded-full transition-all duration-200',
      colorClass,
      sizeClass,
    ]"
  >
    {{ tech }}
  </span>
</template>
