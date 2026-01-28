<script setup lang="ts">
import { ref } from 'vue'
import { projects, type Experience } from '~/data/resume'

const selectedProject = ref<Experience | null>(null)
const showModal = ref(false)

const openModal = (project: Experience) => {
  selectedProject.value = project
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  selectedProject.value = null
}
</script>

<template>
  <div>
    <!-- Section Header -->
    <div class="mb-6">
      <h2 class="text-xl font-bold text-terminal-green terminal-glow mb-2">
        <Icon name="ph:folder-open-duotone" class="mr-2" />
        Projects
      </h2>
      <p class="text-terminal-text-muted text-sm">
        Personal and academic projects I've worked on
      </p>
    </div>

    <!-- Projects Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <ContentCard
        v-for="(project, index) in projects"
        :key="project.id"
        :title="project.role"
        :subtitle="project.company"
        :tags="project.technologies"
        accent-color="cyan"
        class="animate-fade-in"
        :style="{ animationDelay: `${index * 0.1}s` }"
        @click="openModal(project)"
      >
        <template #badge>
          <span class="text-xs px-2 py-1 bg-terminal-cyan/10 text-terminal-cyan rounded">
            {{ project.duration }}
          </span>
        </template>

        <p class="text-sm text-terminal-text-muted line-clamp-2">
          {{ project.description }}
        </p>

        <template #footer>
          <div v-if="project.link" class="mt-3 flex items-center gap-2 text-xs text-terminal-cyan">
            <Icon name="ph:link" size="14" />
            <span>View Project</span>
          </div>
        </template>
      </ContentCard>
    </div>

    <!-- Detail Modal -->
    <UiDetailModal
      :show="showModal"
      :item="selectedProject"
      @close="closeModal"
    />
  </div>
</template>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
