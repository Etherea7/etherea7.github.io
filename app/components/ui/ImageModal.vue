<script setup lang="ts">
import { watch, onUnmounted } from 'vue'

interface Props {
  show: boolean
  src: string
  alt?: string
}

const props = withDefaults(defineProps<Props>(), {
  alt: 'Image'
})

const emit = defineEmits<{
  close: []
}>()

// Handle ESC key to close
const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && props.show) {
    emit('close')
  }
}

// Add/remove event listener
watch(() => props.show, (isShown) => {
  if (isShown) {
    document.addEventListener('keydown', handleKeydown)
    document.body.style.overflow = 'hidden'
  } else {
    document.removeEventListener('keydown', handleKeydown)
    document.body.style.overflow = ''
  }
})

// Cleanup on unmount
onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition name="image-modal">
      <div
        v-if="show"
        class="fixed inset-0 z-50 flex items-center justify-center p-4"
      >
        <!-- Backdrop -->
        <div
          class="absolute inset-0 bg-black/90 backdrop-blur-md"
          @click="emit('close')"
        />

        <!-- Modal Content -->
        <div class="relative max-w-[90vw] max-h-[90vh]">
          <!-- Close Button -->
          <button
            @click="emit('close')"
            class="absolute -top-12 right-0 p-2 text-white/70 hover:text-white transition-colors z-10"
            title="Close (ESC)"
          >
            <Icon name="ph:x" size="28" />
          </button>

          <!-- Image Container -->
          <div class="relative group">
            <img
              :src="src"
              :alt="alt"
              class="max-w-full max-h-[85vh] rounded-xl shadow-2xl object-contain border-2 border-white/10"
            />
            
            <!-- Image Alt Text Overlay -->
            <div 
              class="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent rounded-b-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
              <p class="text-white text-sm text-center font-medium">{{ alt }}</p>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.image-modal-enter-active,
.image-modal-leave-active {
  transition: opacity 0.3s ease;
}

.image-modal-enter-from,
.image-modal-leave-to {
  opacity: 0;
}

.image-modal-enter-active > div:last-child,
.image-modal-leave-active > div:last-child {
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.image-modal-enter-from > div:last-child {
  transform: scale(0.9);
  opacity: 0;
}

.image-modal-leave-to > div:last-child {
  transform: scale(0.9);
  opacity: 0;
}
</style>
