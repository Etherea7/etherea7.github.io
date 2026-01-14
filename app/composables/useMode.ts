export type Mode = 'professional' | 'fun'

export const useMode = () => {
  const mode = useState<Mode>('mode', () => 'professional')

  const toggleMode = () => {
    mode.value = mode.value === 'professional' ? 'fun' : 'professional'
  }

  const setMode = (newMode: Mode) => {
    mode.value = newMode
  }

  const isProfessional = computed(() => mode.value === 'professional')
  const isFun = computed(() => mode.value === 'fun')

  // CSS class for body
  const modeClass = computed(() => mode.value === 'fun' ? 'fun-mode' : '')

  return {
    mode,
    toggleMode,
    setMode,
    isProfessional,
    isFun,
    modeClass,
  }
}
