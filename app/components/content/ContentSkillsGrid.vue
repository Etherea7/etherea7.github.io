<script setup lang="ts">
import { skills } from '~/data/resume'
import { getTechIcon } from '~/data/techIcons'

const skillCategories = [
  { key: 'languages', label: 'Languages', icon: 'ph:code-duotone', color: 'terminal-cyan' },
  { key: 'frameworks', label: 'Frameworks', icon: 'ph:stack-duotone', color: 'terminal-green' },
  { key: 'ai', label: 'AI/ML', icon: 'ph:brain-duotone', color: 'terminal-magenta' },
  { key: 'data', label: 'Data', icon: 'ph:chart-bar-duotone', color: 'terminal-yellow' },
  { key: 'tools', label: 'Tools', icon: 'ph:wrench-duotone', color: 'terminal-orange' },
] as const
</script>

<template>
  <div>
    <!-- Section Header -->
    <div class="mb-6">
      <h2 class="text-xl font-bold text-terminal-yellow terminal-glow mb-2">
        <Icon name="ph:lightning-duotone" class="mr-2" />
        Skills & Technologies
      </h2>
      <p class="text-terminal-text-muted text-sm">
        Technologies and tools I work with
      </p>
    </div>

    <!-- Skills Categories -->
    <div class="space-y-6">
      <div
        v-for="(category, index) in skillCategories"
        :key="category.key"
        class="animate-fade-in"
        :style="{ animationDelay: `${index * 0.1}s` }"
      >
        <!-- Category Header -->
        <div class="flex items-center gap-2 mb-3">
          <Icon :name="category.icon" size="20" :class="`text-${category.color}`" />
          <h3 class="font-semibold text-terminal-text">{{ category.label }}</h3>
        </div>

        <!-- Skills -->
        <div class="flex flex-wrap gap-2">
          <div
            v-for="skill in skills[category.key as keyof typeof skills]"
            :key="skill"
            class="group flex items-center gap-2 px-3 py-2 bg-terminal-bg-secondary border border-terminal-border rounded-lg hover:border-terminal-green transition-all cursor-default"
          >
            <Icon
              :name="getTechIcon(skill).icon"
              size="18"
              :class="getTechIcon(skill).color"
            />
            <span class="text-sm text-terminal-text-muted group-hover:text-terminal-text transition-colors">
              {{ skill }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Stats -->
    <div class="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
      <div
        v-for="(stat, index) in [
          { label: 'Languages', value: skills.languages.length },
          { label: 'Frameworks', value: skills.frameworks.length },
          { label: 'AI/ML Tools', value: skills.ai.length },
          { label: 'DevOps', value: skills.tools.length },
        ]"
        :key="stat.label"
        class="text-center p-4 bg-terminal-bg-secondary border border-terminal-border rounded-lg animate-fade-in"
        :style="{ animationDelay: `${(index + 5) * 0.1}s` }"
      >
        <div class="text-2xl font-bold text-terminal-green">{{ stat.value }}</div>
        <div class="text-xs text-terminal-text-muted">{{ stat.label }}</div>
      </div>
    </div>
  </div>
</template>
