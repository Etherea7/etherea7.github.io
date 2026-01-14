<script setup lang="ts">
const { isProfessional, isFun } = useMode()

const heroRef = ref<HTMLElement | null>(null)

onMounted(() => {
  // GSAP animations will be initialized after client-side hydration
  if (import.meta.client) {
    const { $gsap } = useNuxtApp()

    // Animate hero elements
    $gsap.fromTo(
      '.hero-title',
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.2 }
    )

    $gsap.fromTo(
      '.hero-subtitle',
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.5 }
    )

    $gsap.fromTo(
      '.hero-cta',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', delay: 0.8 }
    )

    // Floating animation for decorative elements
    $gsap.to('.float-element', {
      y: -20,
      duration: 3,
      ease: 'power1.inOut',
      yoyo: true,
      repeat: -1,
    })
  }
})

const scrollToContent = () => {
  const target = document.getElementById(isProfessional.value ? 'experience' : 'hobbies')
  if (target) {
    target.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>

<template>
  <section
    ref="heroRef"
    class="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden"
  >
    <!-- Background Decorations -->
    <div class="absolute inset-0 pointer-events-none overflow-hidden">
      <!-- Gradient orbs -->
      <div
        class="float-element absolute top-20 left-10 w-64 h-64 rounded-full blur-3xl transition-colors duration-500"
        :class="isProfessional ? 'bg-sage-200/40' : 'bg-turquoise-300/30'"
      />
      <div
        class="float-element absolute bottom-20 right-10 w-96 h-96 rounded-full blur-3xl transition-colors duration-500"
        :class="isProfessional ? 'bg-cyan-200/30' : 'bg-coral-300/20'"
        style="animation-delay: 1.5s"
      />
      <div
        class="float-element absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl opacity-20 transition-colors duration-500"
        :class="isProfessional ? 'bg-terracotta' : 'bg-turquoise-400'"
        style="animation-delay: 0.75s"
      />
    </div>

    <!-- Hero Content -->
    <div class="relative z-10 max-w-4xl mx-auto text-center">
      <!-- Pixel Art Decorative Text -->
      <div
        class="font-pixel text-sm mb-4 transition-colors duration-300"
        :class="isProfessional ? 'text-sage-400' : 'text-turquoise-400'"
      >
        {{ isProfessional ? '// Welcome to my portfolio' : '// Beyond the code' }}
      </div>

      <!-- Main Title -->
      <h1
        class="hero-title font-display font-bold text-5xl md:text-7xl lg:text-8xl text-charcoal mb-6 leading-tight"
      >
        Emmanuel
        <span
          class="block transition-colors duration-300"
          :class="isProfessional ? 'text-sage-500' : 'text-turquoise-400'"
        >
          {{ isProfessional ? 'Justin Koh' : 'The Person' }}
        </span>
      </h1>

      <!-- Subtitle -->
      <p
        class="hero-subtitle font-display text-xl md:text-2xl text-slate max-w-2xl mx-auto mb-8"
      >
        <template v-if="isProfessional">
          <span class="text-sage-500 font-medium">AI/ML Engineer</span> &
          <span class="text-cyan-400 font-medium">Data Enthusiast</span>
          <br class="hidden md:block" />
          building intelligent solutions at the intersection of data and code.
        </template>
        <template v-else>
          When I'm not training models or wrangling data, you'll find me
          <span class="text-turquoise-400 font-medium">gaming</span>,
          watching <span class="text-coral-400 font-medium">anime</span>,
          or discovering new <span class="text-turquoise-400 font-medium">music</span>.
        </template>
      </p>

      <!-- CTA Button -->
      <button
        @click="scrollToContent"
        class="hero-cta inline-flex items-center gap-2 px-6 py-3 rounded-full font-display font-medium transition-all duration-300 group"
        :class="[
          isProfessional
            ? 'bg-sage-400 hover:bg-sage-500 text-white'
            : 'bg-turquoise-400 hover:bg-turquoise-500 text-white',
        ]"
      >
        {{ isProfessional ? 'View My Work' : 'Get to Know Me' }}
        <Icon
          name="ph:arrow-down"
          class="w-5 h-5 group-hover:translate-y-1 transition-transform"
        />
      </button>

      <!-- Quick Stats (Professional Mode Only) -->
      <div
        v-if="isProfessional"
        class="mt-16 flex flex-wrap justify-center gap-8"
      >
        <div class="text-center">
          <div class="font-display font-bold text-3xl text-charcoal">4+</div>
          <div class="font-mono text-sm text-slate">Internships</div>
        </div>
        <div class="text-center">
          <div class="font-display font-bold text-3xl text-charcoal">10+</div>
          <div class="font-mono text-sm text-slate">Projects</div>
        </div>
        <div class="text-center">
          <div class="font-display font-bold text-3xl text-charcoal">SMU</div>
          <div class="font-mono text-sm text-slate">Final Year</div>
        </div>
      </div>
    </div>

    <!-- Scroll Indicator -->
    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
      <Icon name="ph:caret-double-down" class="w-6 h-6 text-slate/50" />
    </div>
  </section>
</template>
