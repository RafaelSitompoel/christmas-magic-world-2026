<template>
  <div class="pt-28 pb-16 px-4 sm:px-6 max-w-7xl mx-auto">
    <div class="text-center max-w-2xl mx-auto mb-10">
      <span class="text-xs uppercase tracking-[0.28em] text-[#f6e07d] font-semibold">
        YouTube Data API v3 &amp; Pemutar IFrame
      </span>
      <h1 class="font-display text-4xl sm:text-5xl font-bold text-gold-gradient mt-2">
        Ruang Musik Natal
      </h1>
      <p class="text-slate-300 mt-3 text-sm sm:text-base">
        Cari lagu Natal klasik, lagu Batak, piano yang menenangkan, atau daftar putar instrumental dan dengarkan langsung di sini.
      </p>
    </div>

    <MusicPlayer />
  </div>
</template>

<script setup>
import MusicPlayer from '@/components/MusicPlayer.vue'
</script>
