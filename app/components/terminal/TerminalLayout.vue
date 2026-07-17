<script setup lang="ts">
import { nextTick, ref } from 'vue'
import { useTerminal } from '~/composables/useTerminal'

const { hasContent, sidebarExpanded, theme } = useTerminal()

// Mobile drawer state
const showMobileDrawer = ref(false)
const mobileProfileButton = ref<HTMLButtonElement | null>(null)
const drawerCloseButton = ref<HTMLButtonElement | null>(null)
const drawerRef = ref<HTMLElement | null>(null)
const focusableSelector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

const openDrawer = () => {
  showMobileDrawer.value = true
  nextTick(() => drawerCloseButton.value?.focus())
}

const closeDrawer = () => {
  showMobileDrawer.value = false
  nextTick(() => mobileProfileButton.value?.focus())
}

const handleDrawerKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    closeDrawer()
    return
  }

  if (event.key === 'Tab' && drawerRef.value) {
    const focusableElements = Array.from(
      drawerRef.value.querySelectorAll<HTMLElement>(focusableSelector),
    )
    const firstElement = focusableElements[0]
    const lastElement = focusableElements.at(-1)

    if (!firstElement || !lastElement) {
      event.preventDefault()
      drawerRef.value.focus()
    } else if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault()
      lastElement.focus()
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault()
      firstElement.focus()
    }
  }
}
</script>

<template>
  <div class="terminal-scanlines h-screen flex bg-terminal-bg overflow-hidden" :class="theme !== 'default' ? `theme-${theme}` : ''">
    <!-- Desktop Sidebar -->
    <aside
      class="hidden lg:flex flex-col bg-terminal-bg-secondary border-r border-terminal-border transition-all duration-500 ease-out overflow-hidden"
      :class="[
        hasContent ? 'w-1/3' : 'w-2/5'
      ]"
    >
      <TerminalSidebar />
    </aside>

    <!-- Mobile Drawer -->
    <Teleport to="body">
      <Transition name="drawer">
        <div
          v-if="showMobileDrawer"
          ref="drawerRef"
          role="dialog"
          aria-modal="true"
          aria-label="Profile"
          tabindex="-1"
          class="lg:hidden fixed inset-0 z-50"
          @keydown="handleDrawerKeydown"
        >
          <!-- Backdrop -->
          <div
            class="absolute inset-0 bg-black/70 backdrop-blur-sm"
            @click="closeDrawer"
          />

          <!-- Drawer Content -->
          <div class="absolute left-0 top-0 bottom-0 w-[85%] max-w-[320px] bg-terminal-bg-secondary border-r border-terminal-border overflow-y-auto animate-slide-in-left">
            <div class="sticky top-0 flex justify-end p-4 bg-terminal-bg-secondary/80 backdrop-blur-sm border-b border-terminal-border">
              <button
                ref="drawerCloseButton"
                type="button"
                aria-label="Close profile"
                @click="closeDrawer"
                class="p-2 text-terminal-text-muted hover:text-terminal-green transition-colors"
              >
                <Icon name="ph:x" size="24" />
              </button>
            </div>
            <TerminalSidebar />
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- Main Terminal Area -->
    <main class="flex-1 flex flex-col min-h-0 relative">
      <!-- Mobile Profile Button -->
      <button
        ref="mobileProfileButton"
        type="button"
        aria-label="Open profile"
        class="lg:hidden fixed top-4 left-4 z-40 p-2 bg-terminal-bg-secondary border border-terminal-border rounded-lg text-terminal-text-muted hover:text-terminal-green hover:border-terminal-green transition-all"
        @click="openDrawer"
      >
        <Icon name="ph:user-circle" size="24" />
      </button>

      <TerminalWindow />
    </main>
  </div>
</template>

<style scoped>
.drawer-enter-active,
.drawer-leave-active {
  transition: opacity 0.3s ease;
}

.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}

.drawer-enter-active .animate-slide-in-left,
.drawer-leave-active .animate-slide-in-left {
  transition: transform 0.3s ease;
}

.drawer-enter-from .animate-slide-in-left {
  transform: translateX(-100%);
}

.drawer-leave-to .animate-slide-in-left {
  transform: translateX(-100%);
}
</style>
