<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'

interface Props {
  text: string
  speed?: number
  delay?: number
  showCursor?: boolean
  autoStart?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  speed: 30,
  delay: 0,
  showCursor: true,
  autoStart: true,
})

const emit = defineEmits<{
  complete: []
}>()

const displayText = ref('')
const isComplete = ref(false)
const isAnimating = ref(false)
let cancelFlag = false

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

const startTyping = async () => {
  if (isAnimating.value) return

  displayText.value = ''
  isComplete.value = false
  isAnimating.value = true
  cancelFlag = false

  // Initial delay
  if (props.delay > 0) {
    await sleep(props.delay)
  }

  // Type each character
  for (let i = 0; i < props.text.length; i++) {
    if (cancelFlag) {
      displayText.value = props.text
      break
    }

    displayText.value += props.text[i]
    await sleep(props.speed)
  }

  isComplete.value = true
  isAnimating.value = false
  emit('complete')
}

const skip = () => {
  cancelFlag = true
  displayText.value = props.text
  isComplete.value = true
  isAnimating.value = false
}

const reset = () => {
  cancelFlag = true
  displayText.value = ''
  isComplete.value = false
  isAnimating.value = false
}

// Watch for text changes
watch(() => props.text, () => {
  if (props.autoStart) {
    reset()
    startTyping()
  }
})

// Auto-start on mount
onMounted(() => {
  if (props.autoStart) {
    startTyping()
  }
})

// Expose methods
defineExpose({
  start: startTyping,
  skip,
  reset,
  isComplete,
  isAnimating,
})
</script>

<template>
  <span class="typewriter-text">
    <span>{{ displayText }}</span>
    <span
      v-if="showCursor && !isComplete"
      class="text-terminal-green animate-cursor-blink"
    >█</span>
  </span>
</template>

<style scoped>
.typewriter-text {
  white-space: pre-wrap;
}
</style>
