import { ref, onMounted, onUnmounted } from 'vue'

export function useMotionPreference() {
  const prefersReducedMotion = ref(false)
  const isMobile = ref(false)

  let motionQuery = null

  function updateMotion() {
    if (motionQuery) {
      prefersReducedMotion.value = motionQuery.matches
    }
  }

  function updateViewport() {
    if (typeof window !== 'undefined') {
      isMobile.value = window.innerWidth < 768
    }
  }

  onMounted(() => {
    if (typeof window !== 'undefined') {
      motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
      prefersReducedMotion.value = motionQuery.matches
      motionQuery.addEventListener('change', updateMotion)
      updateViewport()
      window.addEventListener('resize', updateViewport, { passive: true })
    }
  })

  onUnmounted(() => {
    if (motionQuery) {
      motionQuery.removeEventListener('change', updateMotion)
    }
    if (typeof window !== 'undefined') {
      window.removeEventListener('resize', updateViewport)
    }
  })

  return {
    prefersReducedMotion,
    isMobile
  }
}
