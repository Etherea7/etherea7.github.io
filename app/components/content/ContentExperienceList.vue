<script setup lang="ts">
import { ref } from 'vue'
import { experiences, type Experience } from '~/data/resume'

const selectedExperience = ref<Experience | null>(null)
const showModal = ref(false)

const openModal = (experience: Experience) => {
  selectedExperience.value = experience
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  selectedExperience.value = null
}
</script>

<template>
  <div>
    <!-- Section Header -->
    <div class="mb-6">
      <h2 class="text-xl font-bold text-terminal-magenta terminal-glow mb-2">
        <Icon name="ph:briefcase-duotone" class="mr-2" />
        Work Experience
      </h2>
      <p class="text-terminal-text-muted text-sm">
        My professional journey and internships
      </p>
    </div>

    <!-- Timeline -->
    <div class="space-y-4">
      <ContentCard
        v-for="(experience, index) in experiences"
        :key="experience.id"
        :title="experience.company"
        :subtitle="experience.role"
        :tags="experience.technologies"
        accent-color="magenta"
        class="animate-fade-in"
        :style="{ animationDelay: `${index * 0.1}s` }"
        @click="openModal(experience)"
      >
        <template #badge>
          <div class="flex items-center gap-2">
            <span
              v-if="experience.duration === 'Present'"
              class="status-badge active"
            >
              Current
            </span>
            <span
              v-else
              class="text-xs px-2 py-1 bg-terminal-magenta/10 text-terminal-magenta rounded"
            >
              {{ experience.duration }}
            </span>
          </div>
        </template>

        <p class="text-sm text-terminal-text-muted">
          {{ experience.description }}
        </p>

        <!-- Preview of learnings -->
        <ul v-if="experience.learnings.length > 0" class="mt-3 space-y-1">
          <li
            v-for="(learning, i) in experience.learnings.slice(0, 2)"
            :key="i"
            class="text-xs text-terminal-text-subtle flex items-start gap-2"
          >
            <Icon name="ph:caret-right" size="12" class="mt-0.5 text-terminal-magenta" />
            <span>{{ learning }}</span>
          </li>
          <li
            v-if="experience.learnings.length > 2"
            class="text-xs text-terminal-magenta"
          >
            +{{ experience.learnings.length - 2 }} more...
          </li>
        </ul>
      </ContentCard>
    </div>

    <!-- Detail Modal -->
    <UiDetailModal
      :show="showModal"
      :item="selectedExperience"
      @close="closeModal"
    />
  </div>
</template>
