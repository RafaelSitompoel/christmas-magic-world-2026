<template>
  <canvas
    ref="canvasRef"
    @click="launchAtPointer"
    class="w-full h-full block cursor-crosshair"
  ></canvas>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useMotionPreference } from '@/composables/useMotionPreference'
import { useChristmasAudio } from '@/composables/useChristmasAudio'

const canvasRef = ref(null)
const { prefersReducedMotion, isMobile } = useMotionPreference()
const { playFireworkBoom, playFirecrackerSnap } = useChristmasAudio()

let ctx = null
let animId = null
let width = 0
let height = 0

const rockets = []
const particles = []
const confetti = []

const colors = ['#ffd700', '#ef4444', '#22c55e', '#f8fafc', '#60a5fa', '#f472b6']

function resize() {
  if (!canvasRef.value) return
  const parent = canvasRef.value.parentElement
  width = parent ? parent.clientWidth : window.innerWidth
  height = parent ? parent.clientHeight : 500
  canvasRef.value.width = width
  canvasRef.value.height = height
}

function spawnRocket(targetX = null, targetY = null) {
  const x = targetX ?? Math.random() * width * 0.8 + width * 0.1
  const ty = targetY ?? Math.random() * height * 0.42 + height * 0.1
  rockets.push({
    x,
    y: height,
    vx: (Math.random() - 0.5) * 2,
    vy: -Math.sqrt(2 * 0.12 * (height - ty)),
    targetY: ty,
    color: colors[Math.floor(Math.random() * colors.length)]
  })
}

function explode(x, y, color) {
  const count = isMobile.value ? 34 : 62
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.2
    const speed = Math.random() * 4.5 + 1.5
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      decay: Math.random() * 0.015 + 0.012,
      color: Math.random() > 0.25 ? color : '#fff3c4',
      size: Math.random() * 2.5 + 1.2
    })
  }
}

function initConfetti() {
  confetti.length = 0
  const count = prefersReducedMotion.value ? 20 : isMobile.value ? 45 : 90
  for (let i = 0; i < count; i++) {
    confetti.push({
      x: Math.random() * width,
      y: Math.random() * height,
      w: Math.random() * 7 + 4,
      h: Math.random() * 4 + 3,
      vy: Math.random() * 1.4 + 0.7,
      vx: Math.random() * 0.8 - 0.4,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.1,
      color: colors[Math.floor(Math.random() * colors.length)]
    })
  }
}

function launchAtPointer(e) {
  if (!canvasRef.value) return
  const rect = canvasRef.value.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  explode(x, y, colors[Math.floor(Math.random() * colors.length)])
  playFireworkBoom()
  playFirecrackerSnap(0.06, 0.7)
}

let frameTick = 0

function loop() {
  if (!ctx) return
  frameTick += 1

  ctx.fillStyle = 'rgba(5, 11, 24, 0.22)'
  ctx.fillRect(0, 0, width, height)

  if (!prefersReducedMotion.value && frameTick % (isMobile.value ? 42 : 26) === 0) {
    spawnRocket()
  }

  // Rockets
  for (let i = rockets.length - 1; i >= 0; i--) {
    const r = rockets[i]
    r.x += r.vx
    r.y += r.vy
    r.vy += 0.12

    ctx.beginPath()
    ctx.arc(r.x, r.y, 2.5, 0, Math.PI * 2)
    ctx.fillStyle = r.color
    ctx.fill()

    if (r.vy >= 0 || r.y <= r.targetY) {
      explode(r.x, r.y, r.color)
      rockets.splice(i, 1)
    }
  }

  // Firework particles
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i]
    p.x += p.vx
    p.y += p.vy
    p.vy += 0.045
    p.vx *= 0.985
    p.alpha -= p.decay

    if (p.alpha <= 0) {
      particles.splice(i, 1)
      continue
    }

    ctx.save()
    ctx.globalAlpha = p.alpha
    ctx.beginPath()
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
    ctx.fillStyle = p.color
    ctx.fill()
    ctx.restore()
  }

  // Confetti
  for (let i = 0; i < confetti.length; i++) {
    const c = confetti[i]
    if (!prefersReducedMotion.value) {
      c.y += c.vy
      c.x += c.vx
      c.angle += c.spin
      if (c.y > height + 12) {
        c.y = -12
        c.x = Math.random() * width
      }
    }
    ctx.save()
    ctx.translate(c.x, c.y)
    ctx.rotate(c.angle)
    ctx.fillStyle = c.color
    ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h)
    ctx.restore()
  }

  animId = requestAnimationFrame(loop)
}

onMounted(() => {
  if (!canvasRef.value) return
  ctx = canvasRef.value.getContext('2d')
  resize()
  initConfetti()
  spawnRocket(width * 0.3, height * 0.3)
  spawnRocket(width * 0.7, height * 0.25)
  window.addEventListener('resize', resize, { passive: true })
  animId = requestAnimationFrame(loop)
})

onUnmounted(() => {
  if (animId) cancelAnimationFrame(animId)
  window.removeEventListener('resize', resize)
})
</script>
