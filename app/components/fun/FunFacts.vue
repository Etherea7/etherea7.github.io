<script setup lang="ts">
const funFacts = [
  { emoji: '🎮', fact: 'I can spend hours optimizing my game settings for that extra 5 FPS' },
  { emoji: '☕', fact: 'Coffee is my debugging companion - one cup per bug (approximately)' },
  { emoji: '🌙', fact: 'Night owl coder - my best work happens after midnight' },
  { emoji: '🎵', fact: 'I have different playlists for different coding tasks' },
  { emoji: '📚', fact: 'Started coding because I wanted to make games as a kid' },
  { emoji: '🍜', fact: 'Can rank every instant ramen I\'ve tried (it\'s a lot)' },
]

onMounted(() => {
  if (import.meta.client) {
    const { staggerCards } = useScrollAnimations()
    staggerCards('#funfacts-grid', '.funfact-card')
  }
})
</script>

<template>
  <section class="py-24 px-6">
    <div class="max-w-4xl mx-auto">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <span class="font-pixel text-sm text-turquoise-400 block mb-2">
          {{ '<fun_facts>' }}
        </span>
        <h2 class="font-display font-bold text-4xl md:text-5xl text-charcoal mb-4">
          Random Facts
        </h2>
        <p class="font-display text-slate max-w-2xl mx-auto">
          Some things about me that didn't fit anywhere else.
        </p>
      </div>

      <!-- Fun Facts Grid -->
      <div
        id="funfacts-grid"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        <div
          v-for="(item, idx) in funFacts"
          :key="idx"
          class="funfact-card p-4 rounded-xl bg-gradient-to-br from-turquoise-300/10 to-coral-300/10 border-2 border-turquoise-200/30 hover:border-turquoise-300 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
        >
          <div class="text-3xl mb-2">{{ item.emoji }}</div>
          <p class="font-display text-sm text-slate">{{ item.fact }}</p>
        </div>
      </div>

      <!-- Section Closer -->
      <div class="text-center mt-8">
        <span class="font-pixel text-sm text-turquoise-400">
          {{ '</fun_facts>' }}
        </span>
      </div>
    </div>
  </section>
</template>
