import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { TextPlugin } from 'gsap/TextPlugin'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

gsap.registerPlugin(ScrollTrigger, TextPlugin, ScrollToPlugin)

export const animationConfigs = {
  spring: { duration: 0.6, ease: 'back.out(1.2)' },
  smooth: { duration: 0.8, ease: 'power4.out' },
  entrance: { duration: 0.7, ease: 'power3.out' },
  micro: { duration: 0.2, ease: 'power1.out' }
}

export function initializeGSAP() {
  gsap.defaults({ 
    ease: 'power3.out', 
    duration: 0.7,
    force3D: true 
  })
}

/**
 * Optimized entrance animation using GSAP Context for memory safety
 */
export function animateIn(
  element: Element | Element[] | null,
  type: 'fade' | 'slide-up' | 'scale' = 'slide-up',
  config: any = {}
) {
  if (!element) return

  const ctx = gsap.context(() => {
    const variations = {
      fade: { from: { opacity: 0.3 }, to: { opacity: 1 } },
      'slide-up': { from: { opacity: 0.3, y: 30 }, to: { opacity: 1, y: 0 } },
      scale: { from: { opacity: 0.3, scale: 0.98 }, to: { opacity: 1, scale: 1 } }
    }

    const { from, to } = variations[type as keyof typeof variations] || variations['slide-up']
    
    gsap.fromTo(element, 
      { ...from, willChange: 'transform, opacity' }, 
      { 
        ...to, 
        ...animationConfigs.entrance, 
        ...config,
        clearProps: 'willChange',
        overwrite: 'auto' // Prevents "hiccups" from overlapping animations
      }
    )
  })

  return () => ctx.revert()
}

/**
 * Optimized Stagger Reveal
 */
export function staggerReveal(
  elements: Element[] | NodeListOf<Element> | null,
  config: any = {}
) {
  if (!elements || elements.length === 0) return

  const ctx = gsap.context(() => {
    gsap.fromTo(elements,
      { 
        opacity: 0.3, 
        y: 20, 
        scale: 0.99,
        willChange: 'transform, opacity'
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        stagger: 0.05,
        duration: 0.6,
        ease: 'power4.out',
        clearProps: 'willChange',
        overwrite: 'auto',
        ...config
      }
    )
  })

  return () => ctx.revert()
}

export function cleanupGSAP() {
  ScrollTrigger.getAll().forEach(trigger => trigger.kill())
  gsap.killTweensOf('*')
}
