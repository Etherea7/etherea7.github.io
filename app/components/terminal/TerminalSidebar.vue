<script setup lang="ts">
import { ref, computed } from 'vue'
import { profile } from '~/data/profile'
import { getTechIcon } from '~/data/techIcons'

const showImageModal = ref(false)

// Get proper asset URL accounting for baseURL (needed for GitHub Pages)
const profileImageUrl = computed(() => useAssetUrl(profile.profileImage))
</script>

<template>
  <div class="flex flex-col h-full p-6 space-y-6">
    <!-- Profile Section -->
    <div class="text-center">
      <!-- Profile Image -->
      <div class="relative inline-block mb-4">
        <button
          type="button"
          aria-label="Enlarge profile image"
          class="rounded-full"
          @click="showImageModal = true"
        >
          <img
            :src="profileImageUrl"
            :alt="profile.name"
            class="w-24 h-24 rounded-full border-2 border-terminal-green object-cover cursor-pointer hover:border-terminal-cyan hover:scale-105 transition-all duration-200"
            title="Click to enlarge"
            @error="(e) => (e.target as HTMLImageElement).src = 'https://api.dicebear.com/7.x/initials/svg?seed=' + profile.name"
          />
        </button>
        <div
          v-if="profile.status.active"
          class="absolute bottom-1 right-1 w-4 h-4 bg-terminal-green rounded-full border-2 border-terminal-bg-secondary"
        />
      </div>

      <!-- Name & Title -->
      <h1 class="text-xl font-bold text-terminal-text mb-1">
        {{ profile.name }}
      </h1>
      <p class="text-sm text-terminal-green terminal-glow">
        {{ profile.title }}
      </p>
    </div>

    <!-- Status Badge -->
    <div class="flex justify-center">
      <div class="status-badge active">
        <span>{{ profile.status.label }}&nbsp;-&nbsp;</span>
        <span class="font-semibold">{{ profile.status.company }}</span>
      </div>
    </div>

    <!-- Bio -->
    <p class="text-sm text-terminal-text-muted text-center leading-relaxed">
      {{ profile.bio }}
    </p>

    <!-- Social Links -->
    <div class="flex justify-center gap-3">
      <a
        v-for="social in profile.socials"
        :key="social.name"
        :href="social.url"
        target="_blank"
        rel="noopener noreferrer"
        class="social-icon"
        :title="social.name"
      >
        <Icon :name="social.icon" size="20" />
      </a>
    </div>

    <!-- Divider -->
    <div class="border-t border-terminal-border" />

    <!-- Top Skills -->
    <div>
      <h3 class="text-xs font-semibold text-terminal-text-muted uppercase tracking-wider mb-3">
        Top Skills
      </h3>
      <div class="flex flex-wrap gap-2">
        <div
          v-for="(skill, index) in profile.topSkills"
          :key="skill"
          class="tech-badge"
        >
          <Icon :name="getTechIcon(skill).icon" size="14" :class="getTechIcon(skill).color" />
          <span>&nbsp;{{ skill }}<span v-if="index < profile.topSkills.length - 1"> •</span></span>
        </div>
      </div>
    </div>

    <!-- Currently Working On -->
    <div class="mt-auto">
      <h3 class="text-xs font-semibold text-terminal-text-muted uppercase tracking-wider mb-2">
        Currently Working On
      </h3>
      <p class="text-sm text-terminal-cyan">
        {{ profile.currentlyWorkingOn }}
      </p>
    </div>

    <!-- Terminal Decoration -->
    <div class="text-xs text-terminal-text-subtle font-mono">
      <span class="text-terminal-green">visitor</span>@<span class="text-terminal-cyan">emmanuel.dev</span>
    </div>

    <!-- Image Modal -->
    <ImageModal
      :show="showImageModal"
      :src="profileImageUrl"
      :alt="profile.name"
      @close="showImageModal = false"
    />
  </div>
</template>
