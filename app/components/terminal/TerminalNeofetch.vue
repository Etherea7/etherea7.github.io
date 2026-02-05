<script setup lang="ts">
import { computed } from 'vue'

const uptime = computed(() => {
  const start = new Date('2023-01-01').getTime()
  const now = Date.now()
  const diff = now - start
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  return `${days} days`
})

const info = [
  { label: 'OS', value: 'EmmanuelOS v2.0' },
  { label: 'Host', value: 'Portfolio' },
  { label: 'Kernel', value: 'Vue 3.5.13' },
  { label: 'Uptime', value: uptime.value },
  { label: 'Packages', value: '25 (npm)' },
  { label: 'Shell', value: 'zsh 5.9' },
  { label: 'Resolution', value: '1920x1080' },
  { label: 'DE', value: 'Nuxt 3' },
  { label: 'WM', value: 'Tailwind CSS' },
  { label: 'Theme', value: 'Dark (Default)' },
  { label: 'CPU', value: 'Human Brain (1)' },
  { label: 'GPU', value: 'Creativity Matrix 4090' },
  { label: 'Memory', value: 'Infinite (Learning)' },
]
</script>

<template>
  <div class="neofetch-container flex flex-col md:flex-row gap-6 p-2 font-mono text-sm">
    <!-- ASCII Art Logo -->
    <div class="ascii-art text-terminal-cyan whitespace-pre select-none leading-tight hidden sm:block">
       _____                                          _ 
      | ____|  _ __ ___    _ __ ___     __ _   _ __  | |
      |  _|   | '_ ` _ \  | '_ ` _ \   / _` | | '_ \ | |
      | |___  | | | | | | | | | | | | | (_| | | | | || |
      |_____| |_| |_| |_| |_| |_| |_|  \__,_| |_| |_||_|
                                                        
    </div>

    <!-- System Info -->
    <div class="system-info flex flex-col justify-center">
      <div class="mb-2">
        <span class="text-terminal-cyan font-bold">visitor</span>@<span class="text-terminal-magenta font-bold">emmanuel.dev</span>
      </div>
      <div class="separator mb-3 text-terminal-text-muted">---------------------------</div>
      
      <div v-for="item in info" :key="item.label" class="info-row flex gap-2">
        <span class="text-terminal-yellow font-bold">{{ item.label }}:</span>
        <span class="text-terminal-text">{{ item.value }}</span>
      </div>

      <!-- Color Palette -->
      <div class="colors mt-4 flex gap-2">
        <div class="w-8 h-4 bg-black"></div>
        <div class="w-8 h-4 bg-red-500"></div>
        <div class="w-8 h-4 bg-green-500"></div>
        <div class="w-8 h-4 bg-yellow-500"></div>
        <div class="w-8 h-4 bg-blue-500"></div>
        <div class="w-8 h-4 bg-magenta-500"></div>
        <div class="w-8 h-4 bg-cyan-500"></div>
        <div class="w-8 h-4 bg-white"></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ascii-art {
  font-family: 'Courier New', Courier, monospace;
}
</style>
