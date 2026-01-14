<script setup lang="ts">
interface MediaItem {
  id: string
  title: string
  type: 'anime' | 'show' | 'music'
  status?: string
  note?: string
}

const currentlyWatching: MediaItem[] = [
  { id: '1', title: 'Solo Leveling', type: 'anime', status: 'Ongoing', note: 'The animation is incredible!' },
  { id: '2', title: 'Frieren: Beyond Journey\'s End', type: 'anime', status: 'Completed', note: 'Beautifully melancholic' },
  { id: '3', title: 'Jujutsu Kaisen', type: 'anime', status: 'Season 2', note: 'Peak action scenes' },
  { id: '4', title: 'Oshi no Ko', type: 'anime', status: 'Season 2', note: 'That opening though...' },
]

const musicTaste: MediaItem[] = [
  { id: '1', title: 'YOASOBI', type: 'music', note: 'Idol on repeat' },
  { id: '2', title: 'Kenshi Yonezu', type: 'music', note: 'Lemon never gets old' },
  { id: '3', title: 'Lofi Hip Hop', type: 'music', note: 'Study/coding vibes' },
  { id: '4', title: 'Porter Robinson', type: 'music', note: 'Shelter hits different' },
]

onMounted(() => {
  if (import.meta.client) {
    const { fadeInOnScroll } = useScrollAnimations()
    fadeInOnScroll('.media-section')
  }
})
</script>

<template>
  <section id="media" class="py-24 px-6 bg-cream-100">
    <div class="max-w-7xl mx-auto">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <span class="font-pixel text-sm text-turquoise-400 block mb-2">
          {{ '<media>' }}
        </span>
...
        <span class="font-pixel text-sm text-turquoise-400">
          {{ '</media>' }}
        </span>
      </div>
    </div>
  </section>
</template>
