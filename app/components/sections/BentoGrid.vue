<script setup lang="ts">
import { profile, experiences, projects, skills, type Experience } from '@/data/resume'
import BentoCard from '@/components/ui/BentoCard.vue'
import DetailModal from '@/components/ui/DetailModal.vue'

// -- Interaction --
const selectedItem = ref<Experience | null>(null)
const showModal = ref(false)

const openItem = (item: Experience) => {
  selectedItem.value = item
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  setTimeout(() => selectedItem.value = null, 300)
}

// -- Computed Data --
const currentRole = experiences.find(e => e.id === 'cpf')
const pastExperience = experiences.filter(e => e.id !== 'cpf')
const featuredProjects = projects.slice(0, 4)

const props = defineProps<{
  mode: string // 'professional' | 'fun'
}>()
</script>

<template>
  <div class="h-full w-full max-w-[1600px] mx-auto p-4 sm:p-6 lg:p-8 flex flex-col justify-center min-h-[calc(100vh-80px)]">
    
    <!-- GRID LAYOUT -->
    <div class="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-4 gap-4 auto-rows-[minmax(180px,auto)]">
      
      <!-- 1. PROFILE (2x2) -->
      <BentoCard class="md:col-span-2 md:row-span-2 flex flex-col justify-between group cursor-default">
        <div>
          <h1 class="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-2 tracking-tight">
            {{ profile.name }}
          </h1>
          <p class="font-mono text-gray-700 text-sm sm:text-base border-l-4 border-[var(--accent-primary)] pl-3">
            {{ profile.title }}
          </p>
        </div>
        
        <div class="space-y-6">
          <p class="text-gray-600 max-w-md leading-relaxed">
            {{ profile.about }}
          </p>
          
          <div class="flex gap-4">
            <a 
              v-for="social in profile.socials"
              :key="social.name"
              :href="social.url"
              target="_blank"
              class="p-2 rounded-full bg-[var(--accent-primary)]/10 hover:bg-[var(--accent-primary)]/20 text-gray-700 hover:text-[var(--accent-primary)] border-2 border-[var(--accent-primary)]/20 hover:border-[var(--accent-primary)] transition-all"
              :title="social.name"
            >
              <Icon :name="social.icon" size="20" />
            </a>
          </div>
        </div>
      </BentoCard>

      <!-- 2. CURRENT STATUS (2x1) -->
      <BentoCard 
        class="md:col-span-2 cursor-pointer"
        title="Current Status"
        @click="currentRole && openItem(currentRole)"
      >
        <div class="h-full flex flex-col justify-center">
          <div class="flex items-start justify-between">
            <div>
              <h2 class="text-2xl font-bold text-gray-900 mb-1">{{ currentRole?.company }}</h2>
              <p class="text-gray-700 font-medium">{{ currentRole?.role }}</p>
            </div>
            <span class="px-3 py-1.5 rounded-full bg-gradient-to-r from-green-400 to-[var(--accent-primary)] text-white text-xs font-mono border-2 border-green-400 shadow-lg shadow-green-400/30 animate-pulse">
              ● LIVE
            </span>
          </div>
          <p class="mt-4 text-sm text-gray-600 line-clamp-2">
            {{ currentRole?.description }}
          </p>
        </div>
      </BentoCard>

      <!-- 3. EXPERIENCE LIST (1x2) -->
      <BentoCard 
        class="row-span-2 overflow-hidden" 
        title="Experience"
        no-padding
      >
        <div class="p-4 space-y-3 h-full overflow-y-auto custom-scrollbar">
          <div 
            v-for="job in pastExperience" 
            :key="job.id"
            @click="openItem(job)"
            class="p-3 rounded-xl bg-gradient-to-br from-[var(--accent-primary)]/5 to-transparent hover:from-[var(--accent-primary)]/15 border-2 border-[var(--accent-primary)]/20 hover:border-[var(--accent-primary)]/60 cursor-pointer transition-all group/item"
          >
            <div class="flex justify-between items-start mb-1">
              <span class="text-gray-900 font-bold text-sm">{{ job.company }}</span>
              <span class="text-[10px] text-gray-500 font-mono">{{ job.duration.split('–')[0] }}</span>
            </div>
            <p class="text-xs text-gray-600 line-clamp-1 group-hover/item:text-gray-800">{{ job.role }}</p>
          </div>
        </div>
      </BentoCard>

      <!-- 4. SKILLS (1x1) -->
      <BentoCard title="Core Stack" class="">
        <div class="flex flex-wrap gap-2 mt-2">
          <span v-for="skill in skills.frameworks.slice(0, 5)" :key="skill" class="text-xs px-2 py-1 rounded-lg bg-[var(--accent-primary)]/10 border border-[var(--accent-primary)]/30 text-gray-800 font-medium">
            {{ skill }}
          </span>
           <span v-for="skill in skills.languages.slice(0, 3)" :key="skill" class="text-xs px-2 py-1 rounded-lg bg-[var(--accent-primary)]/10 border border-[var(--accent-primary)]/30 text-gray-800 font-medium">
            {{ skill }}
          </span>
        </div>
      </BentoCard>

      <!-- 5. PROJECTS (4x1) -->
      <div class="md:col-span-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <BentoCard 
          v-for="project in featuredProjects"
          :key="project.id"
          class="cursor-pointer"
          @click="openItem(project)"
        >
          <div class="flex flex-col h-full justify-between">
            <div>
              <div class="flex items-center gap-2 mb-2">
                <Icon name="uil:folder" class="text-[var(--accent-primary)]" size="20" />
                <span class="text-xs font-mono text-gray-600">{{ project.technologies[0] }}</span>
              </div>
              <h3 class="text-lg font-bold text-gray-900 mb-2">{{ project.role }}</h3>
              <p class="text-xs text-gray-600 line-clamp-3">{{ project.description }}</p>
            </div>
            <div class="mt-4 flex items-center text-xs text-[var(--accent-primary)] font-medium group-hover:underline">
              View details <Icon name="uil:arrow-right" class="ml-1" />
            </div>
          </div>
        </BentoCard>
      </div>

    </div>

    <DetailModal 
      :show="showModal" 
      :item="selectedItem" 
      @close="closeModal" 
    />
  </div>
</template>

<style scoped>
/* Custom Scrollbar for inner lists */
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.02);
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(156, 175, 136, 0.4);
  border-radius: 4px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: rgba(156, 175, 136, 0.7);
}
</style>

