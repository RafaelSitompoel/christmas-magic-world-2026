<template>
  <div class="pt-28 pb-16 px-4 sm:px-6 max-w-7xl mx-auto">
    <div class="text-center max-w-2xl mx-auto mb-10">
      <span class="text-xs uppercase tracking-[0.28em] text-[#f6e07d] font-semibold">
        Tersimpan Otomatis di Browser Anda
      </span>
      <h1 class="font-display text-4xl sm:text-5xl font-bold text-gold-gradient mt-2">
        Wishlist Natal 2026 Saya
      </h1>
      <p class="text-slate-300 mt-3 text-sm sm:text-base">
        Tambahkan keinginan hadiah Natal Anda, unggah foto kado, tandai yang sudah dibeli, dan hitung total anggaran dalam Rupiah.
      </p>
    </div>

    <Wishlist />
  </div>
</template>

<script setup>
import Wishlist from '@/components/Wishlist.vue'
</script>
