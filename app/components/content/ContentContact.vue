<script setup lang="ts">
const contactMethods = [
  {
    icon: 'ph:envelope-duotone',
    label: 'Email',
    value: 'ejkoh2001@gmail.com',
    url: 'mailto:ejkoh2001@gmail.com',
    color: 'text-terminal-yellow',
    bgColor: 'bg-terminal-yellow/10',
  },
  {
    icon: 'ph:linkedin-logo-duotone',
    label: 'LinkedIn',
    value: 'emmanueljkoh',
    url: 'https://linkedin.com/in/emmanueljkoh',
    color: 'text-terminal-cyan',
    bgColor: 'bg-terminal-cyan/10',
  },
  {
    icon: 'ph:github-logo-duotone',
    label: 'GitHub',
    value: 'Etherea7',
    url: 'https://github.com/Etherea7',
    color: 'text-terminal-magenta',
    bgColor: 'bg-terminal-magenta/10',
  },
]

const contactReasons = [
  'Collaboration opportunities',
  'Project discussions',
  'Software engineering and AI discussions',
  'Just to say hi!',
]
</script>

<template>
  <div>
    <!-- Section Header -->
    <div class="mb-6">
      <h2 class="text-xl font-bold text-terminal-cyan terminal-glow mb-2">
        <Icon name="ph:chat-circle-dots-duotone" class="mr-2" />
        Get In Touch
      </h2>
      <p class="text-terminal-text-muted text-sm">
        I'm always open to interesting conversations and opportunities
      </p>
    </div>

    <!-- Contact Methods Grid -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <a
        v-for="(method, index) in contactMethods"
        :key="method.label"
        :href="method.url"
        target="_blank"
        rel="noopener noreferrer"
        class="content-card p-6 text-center hover:border-terminal-cyan transition-all cursor-pointer animate-fade-in"
        :style="{ animationDelay: `${index * 0.1}s` }"
      >
        <div class="p-3 rounded-lg inline-block mb-3" :class="method.bgColor">
          <Icon :name="method.icon" size="28" :class="method.color" />
        </div>
        <h3 class="font-semibold text-terminal-text mb-1">{{ method.label }}</h3>
        <p class="text-sm text-terminal-text-muted">{{ method.value }}</p>
      </a>
    </div>

    <!-- Reach Out For -->
    <div class="content-card p-6 animate-fade-in" style="animation-delay: 0.3s">
      <h3 class="text-sm font-semibold text-terminal-text-muted uppercase tracking-wider mb-3">
        Feel free to reach out for
      </h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <div
          v-for="(reason, index) in contactReasons"
          :key="index"
          class="flex items-center gap-2 text-terminal-text-muted text-sm"
        >
          <Icon name="ph:check-circle-duotone" size="16" class="text-terminal-cyan flex-shrink-0" />
          <span>{{ reason }}</span>
        </div>
      </div>
      <p class="text-terminal-text-subtle text-xs mt-4">
        I typically respond within 24-48 hours.
      </p>
    </div>
  </div>
</template>
