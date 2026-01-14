<script setup lang="ts">
const { mode, toggleMode, isProfessional } = useMode()
</script>

<template>
  <button
    @click="toggleMode"
    class="relative flex items-center gap-2 px-4 py-2 rounded-full border-2 transition-all duration-300 group"
    :class="[
      isProfessional
        ? 'border-sage-400 bg-sage-100 hover:bg-sage-200'
        : 'border-turquoise-400 bg-turquoise-300/20 hover:bg-turquoise-300/30',
    ]"
    :aria-label="`Switch to ${isProfessional ? 'fun' : 'professional'} mode`"
  >
    <!-- Professional Icon -->
    <span
      :class="[
        'transition-all duration-300',
        isProfessional ? 'opacity-100 scale-100' : 'opacity-40 scale-90',
      ]"
    >
      <Icon name="ph:briefcase-duotone" class="w-5 h-5 text-sage-500" />
    </span>

    <!-- Toggle Switch Track -->
    <div
      class="relative w-12 h-6 rounded-full transition-colors duration-300"
      :class="isProfessional ? 'bg-sage-300' : 'bg-turquoise-400'"
    >
      <!-- Toggle Switch Knob -->
      <div
        class="absolute top-1 w-4 h-4 rounded-full bg-white shadow-md transition-all duration-300 ease-out"
        :class="isProfessional ? 'left-1' : 'left-7'"
      />
    </div>

    <!-- Fun Icon -->
    <span
      :class="[
        'transition-all duration-300',
        !isProfessional ? 'opacity-100 scale-100' : 'opacity-40 scale-90',
      ]"
    >
      <Icon name="ph:game-controller-duotone" class="w-5 h-5 text-turquoise-500" />
    </span>

    <!-- Mode Label (hidden on mobile) -->
    <span
      class="hidden lg:block font-pixel text-xs ml-1 transition-colors duration-300"
      :class="isProfessional ? 'text-sage-600' : 'text-turquoise-500'"
    >
      {{ isProfessional ? 'PRO' : 'FUN' }}
    </span>
  </button>
</template>
