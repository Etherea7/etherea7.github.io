<script setup lang="ts">
interface Hobby {
  id: string
  name: string
  icon: string
  description: string
  color: string
}

const hobbies: Hobby[] = [
  {
    id: 'gaming',
    name: 'Gaming',
    icon: 'ph:game-controller-duotone',
    description: 'From competitive FPS to immersive RPGs, I love exploring virtual worlds and challenging myself.',
    color: 'turquoise',
  },
  {
    id: 'anime',
    name: 'Anime & Manga',
    icon: 'ph:television-duotone',
    description: 'A huge anime fan! Currently deep into shounen, isekai, and slice of life genres.',
    color: 'coral',
  },
  {
    id: 'music',
    name: 'Music',
    icon: 'ph:music-notes-duotone',
    description: 'Always discovering new artists and genres. My playlists range from J-pop to lo-fi to electronic.',
    color: 'turquoise',
  },
  {
    id: 'tech',
    name: 'Tech & Gadgets',
    icon: 'ph:cpu-duotone',
    description: 'Love tinkering with new tech, building PCs, and staying up to date with the latest innovations.',
    color: 'coral',
  },
]

onMounted(() => {
  if (import.meta.client) {
    const { staggerCards } = useScrollAnimations()
    staggerCards('#hobbies-grid', '.hobby-card')
  }
})
</script>

<template>
  <section id="hobbies" class="py-24 px-6">
    <div class="max-w-7xl mx-auto">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <span class="font-pixel text-sm text-turquoise-400 block mb-2">
          {{ '<hobbies>' }}
        </span>
...
        <span class="font-pixel text-sm text-turquoise-400">
          {{ '</hobbies>' }}
        </span>
      </div>
    </div>
  </section>
</template>
