<script setup lang="ts">
import type { Experience } from '@/data/resume'

const props = defineProps<{
  item: Experience | null
  show: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

// Close on escape
onMounted(() => {
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') emit('close')
  })
})

const formatList = (list: string[]) => list.join(' • ')
</script>

<template>
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="opacity-0 scale-95"
    enter-to-class="opacity-100 scale-100"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="opacity-100 scale-100"
    leave-to-class="opacity-0 scale-95"
  >
    <div v-if="show && item" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <!-- Backdrop -->
      <div class="absolute inset-0 bg-black/60 backdrop-blur-md" @click="emit('close')"></div>

      <!-- Modal Content -->
      <div class="relative w-full max-w-2xl bg-white rounded-3xl border border-gray-200 shadow-2xl overflow-hidden max-h-[85vh] flex flex-col">
        <!-- Close Button -->
        <button 
          @click="emit('close')"
          class="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 text-gray-600 transition-colors z-20"
        >
          <Icon name="uil:multiply" size="24" />
        </button>

        <!-- Header -->
        <div class="p-8 bg-gradient-to-b from-gray-50 to-transparent border-b border-gray-100">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-primary)]/10 border border-[var(--accent-primary)]/20 text-xs text-gray-700 mb-4 font-mono">
            {{ item.type === 'work' ? 'Experience' : 'Project' }}
          </div>
          <h2 class="text-3xl font-bold text-gray-900 mb-2 font-display">{{ item.company }}</h2>
          <div class="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-gray-600">
            <span class="text-lg font-medium text-gray-700">{{ item.role }}</span>
            <span class="hidden sm:block opacity-30">•</span>
            <span class="text-sm font-mono">{{ item.duration }}</span>
          </div>
        </div>

        <!-- Scrollable Content -->
        <div class="p-8 overflow-y-auto custom-scrollbar space-y-8">
          
          <!-- Description -->
          <div>
            <h3 class="text-sm font-pixel text-gray-500 mb-3 uppercase tracking-wider">Overview</h3>
            <p class="text-lg text-gray-700 leading-relaxed">
              {{ item.description }}
            </p>
          </div>

          <!-- Technologies -->
          <div v-if="item.technologies.length">
            <h3 class="text-sm font-pixel text-gray-500 mb-3 uppercase tracking-wider">Tech Stack</h3>
            <div class="flex flex-wrap gap-2">
              <span 
                v-for="tech in item.technologies" 
                :key="tech"
                class="px-3 py-1.5 rounded-lg bg-gray-100 border border-gray-200 text-sm text-gray-700"
              >
                {{ tech }}
              </span>
            </div>
          </div>

          <!-- Learnings -->
          <div v-if="item.learnings.length">
            <h3 class="text-sm font-pixel text-gray-500 mb-3 uppercase tracking-wider">Key Achievements</h3>
            <ul class="space-y-3">
              <li 
                v-for="(learning, idx) in item.learnings" 
                :key="idx"
                class="flex items-start gap-3 text-gray-600"
              >
                <Icon name="uil:check" class="flex-shrink-0 mt-1 text-[var(--accent-primary)]" />
                <span>{{ learning }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

