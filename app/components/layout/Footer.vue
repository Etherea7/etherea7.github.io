<script setup lang="ts">
const { isProfessional } = useMode()

const socialLinks = [
  { name: 'GitHub', icon: 'ph:github-logo', url: 'https://github.com/Etherea7' },
  { name: 'LinkedIn', icon: 'ph:linkedin-logo', url: 'https://linkedin.com/in/emmanueljustinkoh' },
  { name: 'Email', icon: 'ph:envelope', url: 'mailto:emmanuel.koh.2022@scis.smu.edu.sg' },
]

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer
    id="contact"
    class="py-16 px-6 transition-colors duration-500"
    :class="isProfessional ? 'bg-cream-200' : 'bg-cream-200'"
  >
    <div class="max-w-7xl mx-auto">
      <!-- Contact Section -->
      <div class="text-center mb-12">
        <h2 class="font-display font-bold text-3xl text-charcoal mb-4">
          {{ isProfessional ? "Let's Connect" : "Say Hi!" }}
        </h2>
        <p class="font-display text-slate max-w-md mx-auto">
          {{
            isProfessional
              ? "I'm always open to discussing new opportunities, projects, or just having a chat about AI/ML."
              : "Want to talk about games, anime, or music? Feel free to reach out!"
          }}
        </p>
      </div>

      <!-- Social Links -->
      <div class="flex justify-center gap-6 mb-12">
        <a
          v-for="link in socialLinks"
          :key="link.name"
          :href="link.url"
          target="_blank"
          rel="noopener noreferrer"
          class="group flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300"
          :class="[
            isProfessional
              ? 'bg-sage-100 hover:bg-sage-200 text-sage-600'
              : 'bg-turquoise-300/20 hover:bg-turquoise-300/30 text-turquoise-500',
          ]"
        >
          <Icon :name="link.icon" class="w-5 h-5" />
          <span class="font-display text-sm">{{ link.name }}</span>
        </a>
      </div>

      <!-- Copyright -->
      <div class="text-center border-t border-cream-300 pt-8">
        <p class="font-mono text-sm text-slate">
          <span class="font-pixel text-xs" :class="isProfessional ? 'text-sage-400' : 'text-turquoise-400'">
            {{ '</>' }}
          </span>
          &nbsp;{{ currentYear }} Emmanuel Justin Koh
        </p>
        <p class="font-display text-xs text-slate/60 mt-2">
          Built with Nuxt 3 & Tailwind CSS
        </p>
      </div>
    </div>
  </footer>
</template>
