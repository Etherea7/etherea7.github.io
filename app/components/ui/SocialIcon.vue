<script setup lang="ts">
interface Props {
  name: string
  url: string
  icon: string
}

defineProps<Props>()
</script>

<template>
  <a
    :href="url"
    target="_blank"
    rel="noopener noreferrer"
    class="social-icon"
    :title="name"
  >
    <Icon :name="icon" size="20" />
  </a>
</template>
