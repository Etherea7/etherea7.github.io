<script setup lang="ts">
import { welcomeArt, welcomeArtMobile } from '~/data/ascii'
import { useCommands } from '~/composables/useCommands'

const { executeCommand } = useCommands()

const quickCommands = [
  { cmd: '/projects', desc: 'View my projects' },
  { cmd: '/work-experience', desc: 'See my work history' },
  { cmd: '/skills', desc: 'Browse my tech stack' },
  { cmd: '/interests', desc: 'Discover my hobbies' },
  { cmd: '/about', desc: 'Learn more about me' },
  { cmd: '/contact', desc: 'Get in touch' },
  { cmd: '/help', desc: 'Show all commands' },
]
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
        Software Engineer @ Dell Technologies
      </p>
      <p class="text-terminal-text-subtle text-sm mt-1">
        Singapore Management University • Information Systems
      </p>
    </div>

    <!-- Interactive Command Hints -->
    <div class="border border-terminal-border rounded p-4 bg-terminal-bg-secondary font-mono text-xs sm:text-sm animate-fade-in" style="animation-delay: 0.4s">
      <p class="text-terminal-text-muted mb-3">Type a command to explore:</p>
      <div class="space-y-1">
        <button
          v-for="item in quickCommands"
          :key="item.cmd"
          @click="executeCommand(item.cmd)"
          class="w-full text-left px-2 py-1 rounded hover:bg-terminal-bg-elevated transition-colors flex gap-4 group cursor-pointer"
        >
          <span class="text-terminal-green group-hover:terminal-glow min-w-[140px]">{{ item.cmd }}</span>
          <span class="text-terminal-text-muted">{{ item.desc }}</span>
        </button>
      </div>
      <p class="text-terminal-text-subtle mt-3 text-xs">
        Pro tip: Use TAB for auto-complete, arrow keys for history
      </p>
    </div>

    <!-- Blinking Cursor Line -->
    <!-- <div class="flex items-center gap-2 animate-fade-in" style="animation-delay: 0.6s">
      <span class="text-terminal-text-subtle text-sm">Ready for input</span>
      <span class="text-terminal-green animate-cursor-blink">█</span>
    </div> -->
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
