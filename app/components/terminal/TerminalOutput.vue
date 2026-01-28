<script setup lang="ts">
import { useTerminal } from '~/composables/useTerminal'

const { history } = useTerminal()
</script>

<template>
  <div class="space-y-2">
    <TerminalLine
      v-for="entry in history"
      :key="entry.id"
      :entry="entry"
    />
  </div>
</template>
