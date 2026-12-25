<template>
  <div class="relative pt-24 pb-16">
    <!-- Full-Width Interactive Fireworks + Confetti Stage -->
    <section class="relative min-h-[520px] sm:min-h-[600px] flex items-center justify-center overflow-hidden border-b border-[#d4af37]/20">
      <div class="absolute inset-0 z-0">
        <Fireworks />
      </div>

      <div class="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center pointer-events-none">
        <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-xs sm:text-sm text-[#f6e07d] mb-5">
          <PartyPopper class="w-4 h-4" />
          <span>Klik di mana saja pada langit untuk meluncurkan kembang api</span>
        </div>

        <h1 class="font-display text-4xl sm:text-6xl lg:text-7xl font-black text-gold-gradient glow-text-gold leading-tight">
          Selamat Tahun Baru 2027
        </h1>

        <p class="font-serif-elegant italic text-xl sm:text-2xl text-slate-200 mt-4 max-w-2xl mx-auto">
          Semoga tahun yang baru membawa sukacita berlimpah, kedamaian tanpa batas, dan momen tak terlupakan bersama orang-orang tercinta.
        </p>

        <div class="mt-8 pointer-events-auto flex flex-wrap justify-center gap-3">
          <button
            type="button"
            @click="celebrateNow"
            class="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-[#d4af37] to-[#f6e07d] text-[#050b18] font-bold text-sm glow-gold hover:scale-105 transition cursor-pointer"
          >
            <Sparkles class="w-4 h-4" />
            Bunyikan Lonceng Tahun Baru
          </button>

          <button
            type="button"
            @click="launchMercun"
            class="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#b91c1c] hover:bg-[#dc2626] text-white font-bold text-sm glow-red hover:scale-105 transition cursor-pointer"
          >
            <Flame class="w-4 h-4" />
            Bunyikan Mercun / Petasan
          </button>
        </div>
      </div>
    </section>

    <!-- Real-Time Countdown + 40-Minute Timer -->
    <section class="max-w-6xl mx-auto px-4 sm:px-6 mt-14 space-y-10">
      <div>
        <h2 class="font-display text-2xl sm:text-3xl font-bold text-center text-white mb-6">
          Hitung Mundur Resmi Menuju 1 Januari 2027
        </h2>
        <Countdown />
      </div>

      <Timer40Minutes />
    </section>
  </div>
</template>

<script setup>
import { PartyPopper, Sparkles, Flame } from 'lucide-vue-next'
import Fireworks from '@/components/Fireworks.vue'
import Countdown from '@/components/Countdown.vue'
import Timer40Minutes from '@/components/Timer40Minutes.vue'
import { useChristmasAudio } from '@/composables/useChristmasAudio'

const { playMagicalChime, playChristmasBell, playFirecrackerString } = useChristmasAudio()

function celebrateNow() {
  playChristmasBell()
  setTimeout(playMagicalChime, 220)
}

function launchMercun() {
  playFirecrackerString()
}
</script>
