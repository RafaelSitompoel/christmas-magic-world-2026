<template>
  <canvas
    ref="canvasRef"
    class="fixed inset-0 pointer-events-none z-10 w-full h-full"
    aria-hidden="true"
  ></canvas>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useMotionPreference } from '@/composables/useMotionPreference'

const canvasRef = ref(null)
const { prefersReducedMotion, isMobile } = useMotionPreference()

let animationId = null
let flakes = []
let ctx = null
let width = 0
let height = 0

function createFlake() {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 2.4 + 0.8,
    speedY: Math.random() * 0.85 + 0.35,
    speedX: Math.random() * 0.45 - 0.22,
    opacity: Math.random() * 0.55 + 0.25,
    swing: Math.random() * Math.PI * 2
  }
}

function initFlakes() {
  const count = prefersReducedMotion.value ? 18 : isMobile.value ? 42 : 95
  flakes = Array.from({ length: count }, createFlake)
}

function resizeCanvas() {
  if (!canvasRef.value) return
  width = window.innerWidth
  height = window.innerHeight
  canvasRef.value.width = width
  canvasRef.value.height = height
  initFlakes()
}

function render() {
  if (!ctx) return
  ctx.clearRect(0, 0, width, height)

  for (let i = 0; i < flakes.length; i++) {
    const f = flakes[i]
    if (!prefersReducedMotion.value) {
      f.swing += 0.015
      f.y += f.speedY
      f.x += f.speedX + Math.sin(f.swing) * 0.25

      if (f.y > height + 6) {
        f.y = -6
        f.x = Math.random() * width
      }
      if (f.x > width + 6) f.x = -6
      if (f.x < -6) f.x = width + 6
    }

    ctx.beginPath()
    ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(248, 250, 252, ${f.opacity})`
    ctx.fill()
  }

  animationId = requestAnimationFrame(render)
}

onMounted(() => {
  if (!canvasRef.value) return
  ctx = canvasRef.value.getContext('2d')
  resizeCanvas()
  window.addEventListener('resize', resizeCanvas, { passive: true })
  animationId = requestAnimationFrame(render)
})

onUnmounted(() => {
  if (animationId) cancelAnimationFrame(animationId)
  window.removeEventListener('resize', resizeCanvas)
})
</script>
