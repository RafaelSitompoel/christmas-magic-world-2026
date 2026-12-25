<template>
  <div class="glass-emerald rounded-3xl p-6 sm:p-8 relative overflow-hidden">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <div class="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#f6e07d] font-semibold">
          <Timer class="w-4 h-4" />
          Pengatur Waktu Fokus &amp; Perayaan
        </div>
        <h3 class="font-display text-xl sm:text-2xl font-bold text-white mt-1">
          Timer Natal 40 Menit
        </h3>
        <p class="text-xs sm:text-sm text-slate-300/85 mt-1">
          Hitung mundur terpisah 40:00 untuk memanggang kue, bernyanyi Natal, atau membungkus kado.
        </p>
      </div>

      <!-- Digital Readout -->
      <div class="text-center sm:text-right">
        <div
          v-if="isFinished"
          class="font-display text-2xl sm:text-3xl font-bold text-[#f6e07d] animate-pulse"
        >
          Waktu Habis! 🔔
        </div>
        <div
          class="font-display text-4xl sm:text-5xl font-bold tabular-nums tracking-wider"
          :class="isFinished ? 'text-rose-300' : 'text-gold-gradient'"
        >
          {{ formattedMinutes }}:{{ formattedSeconds }}
        </div>
      </div>
    </div>

    <!-- Progress Bar -->
    <div class="mt-5 h-2 w-full rounded-full bg-black/35 overflow-hidden border border-white/10">
      <div
        class="h-full bg-gradient-to-r from-[#b91c1c] via-[#d4af37] to-[#f6e07d] transition-all duration-500"
        :style="{ width: `${progressPercent}%` }"
      ></div>
    </div>

    <!-- Controls -->
    <div class="mt-6 flex flex-wrap items-center gap-2.5">
      <button
        v-if="status === 'idle'"
        type="button"
        @click="startTimer"
        class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#f6e07d] text-[#050b18] font-semibold text-sm hover:brightness-105 transition cursor-pointer"
      >
        <Play class="w-4 h-4" />
        Mulai
      </button>

      <button
        v-if="status === 'running'"
        type="button"
        @click="pauseTimer"
        class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#b91c1c] text-white font-semibold text-sm hover:bg-[#dc2626] transition cursor-pointer"
      >
        <Pause class="w-4 h-4" />
        Jeda
      </button>

      <button
        v-if="status === 'paused'"
        type="button"
        @click="resumeTimer"
        class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#f6e07d] text-[#050b18] font-semibold text-sm hover:brightness-105 transition cursor-pointer"
      >
        <Play class="w-4 h-4" />
        Lanjutkan
      </button>

      <button
        type="button"
        @click="resetTimer"
        class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-100 font-medium text-sm border border-white/15 transition cursor-pointer"
      >
        <RotateCcw class="w-4 h-4" />
        Atur Ulang
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onUnmounted } from 'vue'
import { Timer, Play, Pause, RotateCcw } from 'lucide-vue-next'
import { useChristmasAudio } from '@/composables/useChristmasAudio'

const INITIAL_SECONDS = 40 * 60

const { playChristmasBell } = useChristmasAudio()

const remainingSeconds = ref(INITIAL_SECONDS)
const status = ref('idle') // 'idle' | 'running' | 'paused' | 'finished'
const isFinished = computed(() => status.value === 'finished')

let intervalId = null
let endTimestamp = 0
let bellPlayed = false

const formattedMinutes = computed(() =>
  String(Math.floor(remainingSeconds.value / 60)).padStart(2, '0')
)
const formattedSeconds = computed(() =>
  String(remainingSeconds.value % 60).padStart(2, '0')
)
const progressPercent = computed(() => {
  const elapsed = INITIAL_SECONDS - remainingSeconds.value
  return Math.min(100, Math.max(0, (elapsed / INITIAL_SECONDS) * 100))
})

function clearTimerInterval() {
  if (intervalId) {
    clearInterval(intervalId)
    intervalId = null
  }
}

function tick() {
  const diffSec = Math.max(0, Math.ceil((endTimestamp - Date.now()) / 1000))
  remainingSeconds.value = diffSec

  if (diffSec <= 0) {
    clearTimerInterval()
    status.value = 'finished'
    if (!bellPlayed) {
      bellPlayed = true
      playChristmasBell()
    }
  }
}

function startTimer() {
  clearTimerInterval()
  bellPlayed = false
  remainingSeconds.value = INITIAL_SECONDS
  endTimestamp = Date.now() + remainingSeconds.value * 1000
  status.value = 'running'
  intervalId = setInterval(tick, 250)
}

function pauseTimer() {
  if (status.value !== 'running') return
  tick()
  clearTimerInterval()
  status.value = 'paused'
}

function resumeTimer() {
  if (status.value !== 'paused') return
  clearTimerInterval()
  endTimestamp = Date.now() + remainingSeconds.value * 1000
  status.value = 'running'
  intervalId = setInterval(tick, 250)
}

function resetTimer() {
  clearTimerInterval()
  bellPlayed = false
  remainingSeconds.value = INITIAL_SECONDS
  status.value = 'idle'
}

onUnmounted(() => {
  clearTimerInterval()
})
</script>
