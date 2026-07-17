<script setup lang="ts">
import { ref } from 'vue'
import { interests } from '~/data/resume'

const expandedId = ref<string | null>(null)

const toggleExpand = (id: string) => {
  expandedId.value = expandedId.value === id ? null : id
}
</script>

<template>
  <div>
    <!-- Section Header -->
    <div class="mb-6">
      <h2 class="text-xl font-bold text-terminal-orange terminal-glow mb-2">
        <Icon name="ph:heart-duotone" class="mr-2" />
        Interests & Hobbies
      </h2>
      <p class="text-terminal-text-muted text-sm">
        What I enjoy outside of coding
      </p>
    </div>

    <!-- Interests Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <button
        v-for="(interest, index) in interests"
        type="button"
        :key="interest.id"
        class="content-card w-full cursor-pointer text-left transition-all animate-fade-in"
        :class="[
          expandedId === interest.id
            ? 'border-terminal-orange bg-terminal-orange/5'
            : 'hover:border-terminal-orange',
        ]"
        :style="{ animationDelay: `${index * 0.1}s` }"
        @click="toggleExpand(interest.id)"
        :aria-expanded="expandedId === interest.id"
      >
        <!-- Icon & Name -->
        <div class="flex items-center gap-3 mb-2">
          <div class="p-2 bg-terminal-orange/10 rounded-lg">
            <Icon :name="interest.icon" size="24" class="text-terminal-orange" />
          </div>
          <h3 class="font-semibold text-terminal-text">{{ interest.name }}</h3>
        </div>

        <!-- Description -->
        <p class="text-sm text-terminal-text-muted">
          {{ interest.description }}
        </p>

        <!-- Expanded Details -->
        <Transition name="expand">
          <div v-if="expandedId === interest.id && interest.details" class="mt-4">
            <div class="flex flex-wrap gap-2">
              <span
                v-for="detail in interest.details"
                :key="detail"
                class="text-xs px-2 py-1 bg-terminal-bg-elevated border border-terminal-border rounded text-terminal-text-muted"
              >
                {{ detail }}
              </span>
            </div>
          </div>
        </Transition>

        <!-- Expand Indicator -->
        <div
          v-if="interest.details && interest.details.length > 0"
          class="mt-3 flex items-center gap-1 text-xs text-terminal-orange"
        >
          <Icon
            :name="expandedId === interest.id ? 'ph:caret-up' : 'ph:caret-down'"
            size="14"
          />
          <span>{{ expandedId === interest.id ? 'Show less' : 'Show more' }}</span>
        </div>
      </button>
    </div>

    <!-- Fun Fact -->
    <div class="mt-8 p-4 bg-terminal-bg-secondary border border-terminal-border rounded-lg animate-fade-in" style="animation-delay: 0.5s">
      <div class="flex items-start gap-3">
        <Icon name="ph:lightbulb-duotone" size="24" class="text-terminal-yellow mt-0.5" />
        <div>
          <h4 class="font-semibold text-terminal-text mb-1">Fun Fact</h4>
          <p class="text-sm text-terminal-text-muted">
            When I'm not coding, you'll probably find me at church! In my own time I enjoy watching shows, gaming,
            or exploring new technologies. I believe in work-life balance and
            continuous learning!
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.expand-enter-active,
.expand-leave-active {
  transition: all 0.3s ease;
  overflow: hidden;
}

.expand-enter-from,
.expand-leave-to {
  opacity: 0;
  max-height: 0;
  margin-top: 0;
}

.expand-enter-to,
.expand-leave-from {
  opacity: 1;
  max-height: 200px;
}
</style>
