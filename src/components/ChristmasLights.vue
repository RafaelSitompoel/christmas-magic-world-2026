<template>
  <div class="w-full overflow-hidden py-2 select-none" aria-hidden="true">
    <div class="relative flex items-center justify-between gap-2 max-w-7xl mx-auto px-2">
      <!-- Garland Wire -->
      <div class="absolute inset-x-4 top-2 h-[2px] bg-gradient-to-r from-transparent via-[#0f3d2e] to-transparent"></div>

      <div
        v-for="(bulb, idx) in bulbs"
        :key="idx"
        class="relative flex flex-col items-center"
      >
        <span class="w-1.5 h-2 rounded-t-sm bg-slate-700 block"></span>
        <span
          class="w-3 h-4 sm:w-3.5 sm:h-4.5 rounded-full transition-all duration-300 block"
          :style="getBulbStyle(bulb, idx)"
        ></span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'

const props = defineProps({
  count: { type: Number, default: 24 },
  enabled: { type: Boolean, default: true },
  mode: { type: String, default: 'twinkle' }
})

const tick = ref(0)
let intervalId = null

const palette = [
  '#fff3c4', // Warm white
  '#ffd700', // Gold
  '#ef4444', // Christmas red
  '#22c55e'  // Emerald green
]

const bulbs = computed(() =>
  Array.from({ length: props.count }, (_, i) => ({
    color: palette[i % palette.length],
    phase: i
  }))
)

function getBulbStyle(bulb, idx) {
  if (!props.enabled) {
    return {
      backgroundColor: '#1e293b',
      boxShadow: 'none',
      opacity: 0.45
    }
  }

  let active = true
  let brightness = 1

  if (props.mode === 'sequential') {
    active = idx % 4 === tick.value % 4
    brightness = active ? 1 : 0.25
  } else if (props.mode === 'random') {
    active = ((idx * 7 + tick.value * 3) % 5) !== 0
    brightness = active ? 1 : 0.2
  } else if (props.mode === 'twinkle') {
    const wave = Math.sin(tick.value * 0.65 + idx * 0.8)
    brightness = 0.55 + (wave + 1) * 0.225
  }

  return {
    backgroundColor: bulb.color,
    opacity: brightness,
    boxShadow: active
      ? `0 0 12px ${bulb.color}, 0 0 24px ${bulb.color}88`
      : 'none'
  }
}

onMounted(() => {
  intervalId = setInterval(() => {
    tick.value += 1
  }, 420)
})

onUnmounted(() => {
  if (intervalId) clearInterval(intervalId)
})
</script>
