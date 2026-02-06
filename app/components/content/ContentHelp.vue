<script setup lang="ts">
import { commands } from '~/data/commands'

const navigationCommands = commands.filter(c => c.category === 'navigation')
const utilityCommands = commands.filter(c => c.category === 'utility')
const easterEggCommands = commands.filter(c => c.category === 'easter-egg')

const categories = [
  { label: 'Navigation', icon: 'ph:compass-duotone', color: 'text-terminal-green', commands: navigationCommands },
  { label: 'Utility', icon: 'ph:wrench-duotone', color: 'text-terminal-yellow', commands: utilityCommands },
  { label: 'Easter Eggs', icon: 'ph:egg-duotone', color: 'text-terminal-magenta', commands: easterEggCommands },
]

const shortcuts = [
  { key: 'TAB', description: 'Auto-complete commands' },
  { key: 'Up / Down', description: 'Navigate command history' },
  { key: 'ESC', description: 'Close any open modal' },
]
</script>

<template>
  <div>
    <!-- Section Header -->
    <div class="mb-6">
      <h2 class="text-xl font-bold text-terminal-yellow terminal-glow mb-2">
        <Icon name="ph:question-duotone" class="mr-2" />
        Available Commands
      </h2>
      <p class="text-terminal-text-muted text-sm">
        All commands you can use in this terminal
      </p>
    </div>

    <!-- Command Categories -->
    <div class="space-y-6">
      <div
        v-for="(category, catIndex) in categories"
        :key="category.label"
        class="animate-fade-in"
        :style="{ animationDelay: `${catIndex * 0.1}s` }"
      >
        <div class="flex items-center gap-2 mb-3">
          <Icon :name="category.icon" size="20" :class="category.color" />
          <h3 class="font-semibold text-terminal-text">{{ category.label }}</h3>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <div
            v-for="cmd in category.commands"
            :key="cmd.name"
            class="flex items-start gap-3 px-3 py-2 bg-terminal-bg-secondary border border-terminal-border rounded-lg"
          >
            <div class="flex-shrink-0">
              <span class="text-terminal-green font-mono text-sm">/{{ cmd.name }}</span>
              <span
                v-if="cmd.aliases.length > 0"
                class="text-terminal-text-subtle text-xs ml-1"
              >
                ({{ cmd.aliases.map(a => '/' + a).join(', ') }})
              </span>
            </div>
            <span class="text-terminal-text-muted text-sm ml-auto text-right">{{ cmd.description }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Keyboard Shortcuts -->
    <div class="mt-8 content-card p-6 animate-fade-in" style="animation-delay: 0.3s">
      <div class="flex items-center gap-2 mb-3">
        <Icon name="ph:keyboard-duotone" size="20" class="text-terminal-cyan" />
        <h3 class="font-semibold text-terminal-text">Keyboard Shortcuts</h3>
      </div>
      <div class="space-y-2">
        <div
          v-for="shortcut in shortcuts"
          :key="shortcut.key"
          class="flex items-center gap-3"
        >
          <kbd class="px-2 py-1 bg-terminal-bg-elevated border border-terminal-border rounded text-xs text-terminal-cyan font-mono min-w-[80px] text-center">
            {{ shortcut.key }}
          </kbd>
          <span class="text-sm text-terminal-text-muted">{{ shortcut.description }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
