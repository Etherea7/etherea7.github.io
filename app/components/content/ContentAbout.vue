<script setup lang="ts">
import { profile } from '~/data/profile'
import { getTechIcon } from '~/data/techIcons'

const drivingForces = [
  'Building AI-powered applications that solve real problems',
  'Exploring the latest in LLMs and RAG architectures',
  'Creating intuitive data visualizations and dashboards',
  'Continuous learning and pushing technical boundaries',
]
</script>

<template>
  <div>
    <!-- Section Header -->
    <div class="mb-6">
      <h2 class="text-xl font-bold text-terminal-green terminal-glow mb-2">
        <Icon name="ph:user-circle-duotone" class="mr-2" />
        About Me
      </h2>
      <p class="text-terminal-text-muted text-sm">
        Get to know me better
      </p>
    </div>

    <!-- Bio Card -->
    <div class="content-card p-6 mb-4 animate-fade-in">
      <div class="flex items-center justify-between gap-4 mb-4">
        <div>
          <h3 class="text-lg font-bold text-terminal-text">{{ profile.name }}</h3>
          <p class="text-terminal-green text-sm">{{ profile.title }}</p>
        </div>
        <div
          v-if="profile.status.active"
          class="flex items-center gap-2 px-3 py-1 bg-terminal-green/10 border border-terminal-green/30 rounded-full"
        >
          <span class="w-2 h-2 rounded-full bg-terminal-green animate-pulse" />
          <span class="text-xs text-terminal-green whitespace-nowrap">{{ profile.status.label }} {{ profile.status.company }}</span>
        </div>
      </div>

      <p class="text-terminal-text-muted leading-relaxed mb-6">
        {{ profile.bio }}
      </p>

      <!-- What Drives Me -->
      <div>
        <h4 class="text-sm font-semibold text-terminal-cyan mb-3">What Drives Me</h4>
        <ul class="space-y-2">
          <li
            v-for="(item, index) in drivingForces"
            :key="index"
            class="flex items-start gap-3 text-terminal-text-muted text-sm animate-fade-in"
            :style="{ animationDelay: `${index * 0.1}s` }"
          >
            <Icon name="ph:caret-right" size="14" class="mt-0.5 text-terminal-green flex-shrink-0" />
            <span>{{ item }}</span>
          </li>
        </ul>
      </div>
    </div>

    <!-- Bottom Row: Education + Top Skills -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <!-- Education Card -->
      <div class="content-card p-6 animate-fade-in" style="animation-delay: 0.2s">
        <div class="flex items-center gap-2 mb-3">
          <Icon name="ph:graduation-cap-duotone" size="20" class="text-terminal-cyan" />
          <h3 class="font-semibold text-terminal-text">Education</h3>
        </div>
        <p class="text-terminal-text-muted text-sm">
          Information Systems @ Singapore Management University
        </p>
        <p class="text-terminal-text-subtle text-xs mt-1">
          Second major in Data Science & Analytics • 2022–2026
        </p>
      </div>

      <!-- Top Skills Card -->
      <div class="content-card p-6 animate-fade-in" style="animation-delay: 0.3s">
        <div class="flex items-center gap-2 mb-3">
          <Icon name="ph:star-duotone" size="20" class="text-terminal-yellow" />
          <h3 class="font-semibold text-terminal-text">Top Skills</h3>
        </div>
        <div class="flex flex-wrap gap-2">
          <div
            v-for="skill in profile.topSkills"
            :key="skill"
            class="flex items-center gap-1.5 px-2 py-1 bg-terminal-bg-secondary border border-terminal-border rounded text-sm"
          >
            <Icon
              :name="getTechIcon(skill).icon"
              size="14"
              :class="getTechIcon(skill).color"
            />
            <span class="text-terminal-text-muted text-xs">{{ skill }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Currently Working On -->
    <div class="mt-4 content-card p-4 animate-fade-in" style="animation-delay: 0.4s">
      <div class="flex items-center gap-3">
        <Icon name="ph:rocket-duotone" size="20" class="text-terminal-magenta" />
        <div>
          <span class="text-xs text-terminal-text-subtle">Currently working on</span>
          <p class="text-sm text-terminal-text-muted">{{ profile.currentlyWorkingOn }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
