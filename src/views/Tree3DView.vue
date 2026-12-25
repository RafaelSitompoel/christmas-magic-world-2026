<template>
  <div class="pt-28 pb-16 px-4 sm:px-6 max-w-7xl mx-auto">
    <div class="text-center max-w-2xl mx-auto mb-10">
      <span class="text-xs uppercase tracking-[0.28em] text-[#f6e07d] font-semibold">
        Pengalaman Interaktif Three.js
      </span>
      <h1 class="font-display text-4xl sm:text-5xl font-bold text-gold-gradient mt-2">
        Pohon Natal 3D
      </h1>
      <p class="text-slate-300 mt-3 text-sm sm:text-base">
        Putar pohon dengan mouse atau sentuhan jari. Klik bintang bercahaya di puncak untuk memutar lagu Natal, ketuk ornamen untuk bunyi lonceng, dan ganti mode lampu.
      </p>
    </div>

    <ChristmasTree3D />
  </div>
</template>

<script setup>
import ChristmasTree3D from '@/components/ChristmasTree3D.vue'
</script>
