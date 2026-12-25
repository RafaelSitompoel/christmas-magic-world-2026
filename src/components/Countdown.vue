<template>
  <div class="w-full">
    <div v-if="isNewYearReached" class="text-center py-6">
      <p class="font-display text-3xl sm:text-5xl font-bold text-gold-gradient glow-text-gold">
        Selamat Tahun Baru 2027!
      </p>
      <p class="text-slate-300 mt-2 text-sm sm:text-base">
        Jarum jam telah menunjukkan tengah malam 1 Januari 2027. Semoga penuh sukacita dan keajaiban!
      </p>
    </div>

    <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5">
      <div
        v-for="unit in timeUnits"
        :key="unit.label"
        class="glass-panel rounded-2xl p-4 sm:p-6 text-center relative overflow-hidden group hover:border-[#d4af37]/50 transition-colors"
      >
        <div
          class="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#d4af37]/70 to-transparent"
        ></div>
        <div class="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-gold-gradient tabular-nums">
          {{ unit.value }}
        </div>
        <div class="mt-2 text-xs sm:text-sm uppercase tracking-[0.22em] text-slate-300/85 font-medium">
          {{ unit.label }}
        </div>
      </div>
    </div>

    <p class="text-center text-xs text-slate-400 mt-4">
      Hitung mundur waktu nyata menuju <strong class="text-[#f6e07d]">1 Januari 2027 pukul 00:00:00</strong> (Waktu Lokal Anda)
    </p>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const TARGET_TIMESTAMP = new Date(2027, 0, 1, 0, 0, 0, 0).getTime()

const days = ref(0)
const hours = ref(0)
const minutes = ref(0)
const seconds = ref(0)
const isNewYearReached = ref(false)

let intervalId = null

function updateCountdown() {
  const now = Date.now()
  const diff = TARGET_TIMESTAMP - now

  if (diff <= 0) {
    days.value = 0
    hours.value = 0
    minutes.value = 0
    seconds.value = 0
    isNewYearReached.value = true
    return
  }

  isNewYearReached.value = false
  const totalSeconds = Math.floor(diff / 1000)
  days.value = Math.floor(totalSeconds / 86400)
  hours.value = Math.floor((totalSeconds % 86400) / 3600)
  minutes.value = Math.floor((totalSeconds % 3600) / 60)
  seconds.value = totalSeconds % 60
}

function pad(val) {
  return String(val).padStart(2, '0')
}

const timeUnits = computed(() => [
  { label: 'Hari', value: pad(days.value) },
  { label: 'Jam', value: pad(hours.value) },
  { label: 'Menit', value: pad(minutes.value) },
  { label: 'Detik', value: pad(seconds.value) }
])

onMounted(() => {
  updateCountdown()
  if (intervalId) clearInterval(intervalId)
  intervalId = setInterval(updateCountdown, 1000)
})

onUnmounted(() => {
  if (intervalId) {
    clearInterval(intervalId)
    intervalId = null
  }
})
</script>
