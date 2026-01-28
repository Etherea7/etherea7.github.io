<script setup lang="ts">
import { welcomeArt, welcomeArtMobile, commandHints } from '~/data/ascii'
</script>

<template>
  <div class="terminal-welcome space-y-6">
    <!-- ASCII Art Banner - Desktop -->
    <pre class="ascii-art text-terminal-green terminal-glow hidden md:block animate-fade-in">{{ welcomeArt }}</pre>

    <!-- ASCII Art Banner - Mobile -->
    <pre class="ascii-art text-terminal-green terminal-glow md:hidden animate-fade-in">{{ welcomeArtMobile }}</pre>

    <!-- Subtitle -->
    <div class="text-center animate-fade-in" style="animation-delay: 0.2s">
      <p class="text-terminal-text-muted">
        AI/ML Engineer & Data Enthusiast
      </p>
      <p class="text-terminal-text-subtle text-sm mt-1">
        Singapore Management University • Information Systems
      </p>
    </div>

    <!-- Command Hints -->
    <pre class="text-terminal-text-muted text-xs sm:text-sm animate-fade-in" style="animation-delay: 0.4s">{{ commandHints }}</pre>

    <!-- Blinking Cursor Line -->
    <div class="flex items-center gap-2 animate-fade-in" style="animation-delay: 0.6s">
      <span class="text-terminal-text-subtle text-sm">Ready for input</span>
      <span class="text-terminal-green animate-cursor-blink">█</span>
    </div>
  </div>
</template>

<style scoped>
.terminal-welcome {
  max-width: 100%;
  overflow-x: auto;
}

.ascii-art {
  font-size: clamp(6px, 1.5vw, 14px);
  line-height: 1.1;
}

@media (max-width: 640px) {
  .ascii-art {
    font-size: 10px;
  }
}
</style>
