import { ref } from 'vue'

const isTyping = ref(false)
let cancelFlag = false

export function useTypewriter() {
  // Type text character by character
  const typewrite = async (
    element: HTMLElement,
    text: string,
    speed: number = 30
  ): Promise<void> => {
    if (!element) return

    isTyping.value = true
    cancelFlag = false
    element.textContent = ''

    for (let i = 0; i < text.length; i++) {
      if (cancelFlag) {
        element.textContent = text
        break
      }

      element.textContent += text[i]
      await sleep(speed)
    }

    isTyping.value = false
  }

  // Type multiple lines with delay between each
  const typewriteLines = async (
    element: HTMLElement,
    lines: string[],
    charSpeed: number = 30,
    lineDelay: number = 100
  ): Promise<void> => {
    if (!element) return

    isTyping.value = true
    cancelFlag = false
    element.textContent = ''

    for (let lineIndex = 0; lineIndex < lines.length; lineIndex++) {
      if (cancelFlag) {
        element.textContent = lines.join('\n')
        break
      }

      const line = lines[lineIndex]

      for (let charIndex = 0; charIndex < line.length; charIndex++) {
        if (cancelFlag) break
        element.textContent += line[charIndex]
        await sleep(charSpeed)
      }

      if (lineIndex < lines.length - 1) {
        element.textContent += '\n'
        await sleep(lineDelay)
      }
    }

    isTyping.value = false
  }

  // Cancel ongoing typewriter effect
  const cancel = () => {
    cancelFlag = true
  }

  // Skip to end
  const skipToEnd = (element: HTMLElement, text: string) => {
    cancel()
    if (element) {
      element.textContent = text
    }
    isTyping.value = false
  }

  return {
    isTyping,
    typewrite,
    typewriteLines,
    cancel,
    skipToEnd,
  }
}

// Helper function
function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

// Reactive typewriter hook for use in components
export function useTypewriterText(
  initialText: string = '',
  options: { speed?: number; autoStart?: boolean } = {}
) {
  const { speed = 30, autoStart = false } = options

  const displayText = ref('')
  const isComplete = ref(false)
  const isAnimating = ref(false)
  let cancelFlag = false

  const start = async (text?: string) => {
    const textToType = text ?? initialText
    displayText.value = ''
    isComplete.value = false
    isAnimating.value = true
    cancelFlag = false

    for (let i = 0; i < textToType.length; i++) {
      if (cancelFlag) {
        displayText.value = textToType
        break
      }
      displayText.value += textToType[i]
      await sleep(speed)
    }

    isComplete.value = true
    isAnimating.value = false
  }

  const skip = (text?: string) => {
    cancelFlag = true
    displayText.value = text ?? initialText
    isComplete.value = true
    isAnimating.value = false
  }

  const reset = () => {
    cancelFlag = true
    displayText.value = ''
    isComplete.value = false
    isAnimating.value = false
  }

  if (autoStart && initialText) {
    start()
  }

  return {
    displayText,
    isComplete,
    isAnimating,
    start,
    skip,
    reset,
  }
}
