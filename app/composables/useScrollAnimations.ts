export const useScrollAnimations = () => {
  const { $gsap, $ScrollTrigger } = useNuxtApp()

  // Fade in elements on scroll
  const fadeInOnScroll = (selector: string, options?: {
    start?: string
    stagger?: number
    y?: number
  }) => {
    const { start = 'top 85%', stagger = 0.15, y = 60 } = options || {}

    $gsap.fromTo(
      selector,
      { opacity: 0, y },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger,
        scrollTrigger: {
          trigger: selector,
          start,
          toggleActions: 'play none none reverse',
        },
      }
    )
  }

  // Staggered reveal for bento grid cards
  const staggerCards = (containerSelector: string, cardSelector: string) => {
    $gsap.fromTo(
      `${containerSelector} ${cardSelector}`,
      { opacity: 0, y: 80, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerSelector,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    )
  }

  // Parallax effect for sections
  const parallax = (selector: string, yPercent: number = 30) => {
    $gsap.to(selector, {
      yPercent,
      ease: 'none',
      scrollTrigger: {
        trigger: selector,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    })
  }

  // Text reveal animation (character by character)
  const textReveal = (selector: string) => {
    const element = document.querySelector(selector)
    if (!element) return

    const text = element.textContent || ''
    element.innerHTML = text
      .split('')
      .map((char) => `<span class="inline-block">${char === ' ' ? '&nbsp;' : char}</span>`)
      .join('')

    $gsap.fromTo(
      `${selector} span`,
      { opacity: 0, y: 50, rotateX: -90 },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 0.5,
        stagger: 0.03,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: selector,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    )
  }

  // Scale up on scroll
  const scaleIn = (selector: string) => {
    $gsap.fromTo(
      selector,
      { opacity: 0, scale: 0.8 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: selector,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    )
  }

  // Slide in from side
  const slideIn = (selector: string, direction: 'left' | 'right' = 'left') => {
    const x = direction === 'left' ? -100 : 100

    $gsap.fromTo(
      selector,
      { opacity: 0, x },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: selector,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    )
  }

  // Refresh ScrollTrigger (call after DOM updates)
  const refresh = () => {
    $ScrollTrigger.refresh()
  }

  // Kill all ScrollTrigger instances
  const killAll = () => {
    $ScrollTrigger.getAll().forEach((trigger: any) => trigger.kill())
  }

  return {
    fadeInOnScroll,
    staggerCards,
    parallax,
    textReveal,
    scaleIn,
    slideIn,
    refresh,
    killAll,
  }
}
