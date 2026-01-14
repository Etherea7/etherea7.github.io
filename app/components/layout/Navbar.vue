<script setup lang="ts">
const { isProfessional } = useMode()

const scrolled = ref(false)

onMounted(() => {
  window.addEventListener('scroll', () => {
    scrolled.value = window.scrollY > 50
  })
})

const scrollToSection = (id: string) => {
  const element = document.getElementById(id)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>

<template>
  <nav
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      scrolled
        ? 'bg-cream-100/90 backdrop-blur-md shadow-sm py-3'
        : 'bg-transparent py-5',
    ]"
  >
    <div class="max-w-7xl mx-auto px-6 flex items-center justify-between">
      <!-- Logo / Name -->
      <a
        href="#"
        class="font-display font-bold text-xl text-charcoal hover:text-sage-500 transition-colors"
      >
        <span class="font-pixel text-sm text-sage-400 mr-1">{">"}</span>
        EJK
      </a>

      <!-- Navigation Links -->
      <div class="hidden md:flex items-center gap-8">
        <button
          v-if="isProfessional"
          @click="scrollToSection('experience')"
          class="font-display text-slate hover:text-sage-500 transition-colors"
        >
          Experience
        </button>
        <button
          v-if="isProfessional"
          @click="scrollToSection('projects')"
          class="font-display text-slate hover:text-sage-500 transition-colors"
        >
          Projects
        </button>
        <button
          v-if="isProfessional"
          @click="scrollToSection('skills')"
          class="font-display text-slate hover:text-sage-500 transition-colors"
        >
          Skills
        </button>
        <button
          v-if="!isProfessional"
          @click="scrollToSection('hobbies')"
          class="font-display text-slate hover:text-turquoise-400 transition-colors"
        >
          Hobbies
        </button>
        <button
          v-if="!isProfessional"
          @click="scrollToSection('media')"
          class="font-display text-slate hover:text-turquoise-400 transition-colors"
        >
          Media
        </button>
        <button
          @click="scrollToSection('contact')"
          class="font-display text-slate hover:text-sage-500 transition-colors"
        >
          Contact
        </button>
      </div>

      <!-- Mode Toggle -->
      <ModeToggle />
    </div>
  </nav>
</template>
