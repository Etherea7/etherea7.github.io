<script setup lang="ts">
const { modeClass } = useMode()
</script>

<template>
  <div :class="['min-h-screen transition-colors duration-500', modeClass]">
    <Navbar />
    <main>
      <slot />
    </main>
    <Footer />
  </div>
</template>
