<template>
  <div class="min-h-screen flex flex-col relative bg-[#050b18] text-[#f8fafc]">
    <Snowfall />
    <Navbar />

    <main class="flex-1 relative z-20">
      <RouterView />
    </main>

    <Footer />
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'
import { RouterView } from 'vue-router'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from '@/components/Navbar.vue'
import Snowfall from '@/components/Snowfall.vue'
import Footer from '@/components/Footer.vue'
import { useMotionPreference } from '@/composables/useMotionPreference'

gsap.registerPlugin(ScrollTrigger)

const { prefersReducedMotion } = useMotionPreference()
let lenis = null
let rafCallback = null

onMounted(() => {
  if (prefersReducedMotion.value) return

  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true
  })

  lenis.on('scroll', ScrollTrigger.update)

  rafCallback = (time) => {
    lenis?.raf(time * 1000)
  }
  gsap.ticker.add(rafCallback)
  gsap.ticker.lagSmoothing(0)
})

onUnmounted(() => {
  if (rafCallback) {
    gsap.ticker.remove(rafCallback)
    rafCallback = null
  }
  if (lenis) {
    lenis.destroy()
    lenis = null
  }
})
</script>
