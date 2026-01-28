<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'
import { useTerminal } from '~/composables/useTerminal'

const { history, currentView } = useTerminal()

const outputContainer = ref<HTMLElement | null>(null)

// Auto-scroll to bottom when new content is added
watch(
  () => history.value.length,
  async () => {
    await nextTick()
    if (outputContainer.value) {
      outputContainer.value.scrollTop = outputContainer.value.scrollHeight
    }
  }
)
</script>

<template>
  <div class="flex flex-col h-full">
    <!-- Terminal Header (optional macOS style) -->
    <div class="terminal-header hidden sm:flex">
      <div class="terminal-header-dot red" />
      <div class="terminal-header-dot yellow" />
      <div class="terminal-header-dot green" />
      <span class="ml-4 text-xs text-terminal-text-muted">visitor@emmanuel.dev — zsh</span>
    </div>

    <!-- Output Area -->
    <div
      ref="outputContainer"
      class="flex-1 overflow-y-auto p-4 lg:p-6 space-y-4"
    >
      <!-- Welcome Message (shown on home) -->
      <TerminalWelcome v-if="currentView === 'home' && history.length === 0" />

      <!-- Terminal History -->
      <TerminalOutput />

      <!-- Content Display -->
      <div v-if="currentView !== 'home'" class="mt-6">
        <ContentProjectsGrid v-if="currentView === 'projects'" />
        <ContentExperienceList v-if="currentView === 'experience'" />
        <ContentSkillsGrid v-if="currentView === 'skills'" />
        <ContentInterestsDisplay v-if="currentView === 'interests'" />
      </div>
    </div>

    <!-- Input Area (Sticky) -->
    <div class="sticky bottom-0 bg-terminal-bg border-t border-terminal-border">
      <TerminalInput />
    </div>
  </div>
</template>
