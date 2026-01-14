<script setup lang="ts">
const { isProfessional, isFun, mode } = useMode()

// Page meta
useHead({
  title: 'Emmanuel Justin Koh - Portfolio',
  meta: [
    {
      name: 'description',
      content: isProfessional.value
        ? 'AI/ML Engineer & Data Enthusiast - Portfolio of Emmanuel Justin Koh'
        : 'Get to know Emmanuel beyond the code - hobbies, interests, and more',
    },
  ],
})

// Refresh scroll animations when mode changes
watch(mode, async () => {
  await nextTick()
  if (import.meta.client) {
    const { refresh } = useScrollAnimations()
    refresh()
  }
})
</script>

<template>
  <div>
    <Transition
      enter-active-class="transition-all duration-500 ease-out"
      enter-from-class="opacity-0 translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-300 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
      mode="out-in"
    >
      <!-- Professional Mode: Bento Grid -->
      <div v-if="isProfessional" key="professional">
        <BentoGrid mode="professional" />
      </div>

      <!-- Fun Mode Content (Kept as requested, maybe refactor later to also use grid or keep as list for contrast) -->
      <div v-else key="fun">
        <!-- Re-using existing fun components for now, but potentially wrapped in a container if needed -->
        <div class="max-w-7xl mx-auto pt-24 px-6">
           <div class="text-center mb-12">
             <h1 class="text-4xl font-display text-white mb-4">Off Duty Mode</h1>
             <p class="text-sage-400">What I do when I'm not coding</p>
           </div>
           <HobbiesSection />
           <MediaSection />
           <FunFacts />
        </div>
      </div>
    </Transition>
  </div>
</template>
