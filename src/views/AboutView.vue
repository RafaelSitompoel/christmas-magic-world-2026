<template>
  <div class="pt-28 pb-16 px-4 sm:px-6 max-w-6xl mx-auto space-y-12">
    <!-- Hero Story -->
    <section class="text-center max-w-3xl mx-auto">
      <div
        class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-xs uppercase tracking-[0.26em] text-[#f6e07d] font-semibold mb-4"
      >
        <Sparkles class="w-4 h-4" />
        Tentang Christmas Wonderland 2026
      </div>
      <h1 class="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-gold-gradient leading-tight">
        Iman, Musik &amp; Sukacita Natal
      </h1>
      <p class="font-serif-elegant italic text-xl sm:text-2xl text-slate-200/90 mt-4 leading-relaxed">
        “Merayakan kehangatan Natal 2026 dan melangkah ke Tahun Baru 2027 dengan rasa syukur, harmoni, dan pengharapan.”
      </p>
    </section>

    <!-- Main Story & Spirit Cards -->
    <section class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div class="lg:col-span-7 glass-panel rounded-3xl p-7 sm:p-10 flex flex-col justify-between space-y-6">
        <div class="space-y-4">
          <h2 class="font-display text-2xl sm:text-3xl font-bold text-white">
            Kisah di Balik Website Ini
          </h2>
          <p class="text-slate-300 leading-relaxed">
            <strong class="text-[#f6e07d]">Christmas Wonderland 2026</strong> dibuat sebagai ruang digital untuk merangkum momen-momen terbaik musim liburan—mulai dari pohon Natal 3D yang bercahaya, alunan lagu Natal dan lagu Batak, hingga kenangan pribadi serta daftar harapan untuk tahun yang akan datang.
          </p>
          <p class="text-slate-300 leading-relaxed">
            Baik saat Anda mendengarkan lagu pujian Natal, menyalakan lampu pohon Natal 3D interaktif, melihat galeri kenangan kampus dan panggung musik, maupun menghitung mundur detik-detik menuju <strong class="text-emerald-300">1 Januari 2027</strong>, setiap bagian dirancang agar terasa hangat, hidup, dan bermakna.
          </p>
        </div>

        <div class="pt-4 border-t border-white/10 flex flex-wrap items-center gap-3">
          <button
            type="button"
            @click="playBlessingChime"
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#f6e07d] text-[#050b18] font-semibold text-sm hover:brightness-105 transition cursor-pointer"
          >
            <Bell class="w-4 h-4" />
            Putar Lonceng Berkat Natal
          </button>
          <RouterLink
            to="/gallery"
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium text-sm border border-white/15 transition"
          >
            <Image class="w-4 h-4 text-[#f6e07d]" />
            Lihat Galeri Foto
          </RouterLink>
          <a
            href="https://www.instagram.com/gilbert_prdd?bqrl=MTZ4YmQ0ZHNua21scA=="
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-pink-600/80 to-amber-500/80 hover:brightness-110 text-white font-medium text-sm border border-white/15 transition"
          >
            <Instagram class="w-4 h-4" />
            @gilbert_prdd
          </a>
        </div>
      </div>

      <!-- Festive Pillars -->
      <div class="lg:col-span-5 grid grid-cols-1 gap-4">
        <div class="glass-emerald rounded-3xl p-6 space-y-2">
          <div class="flex items-center gap-2.5 text-[#f6e07d]">
            <Music class="w-5 h-5" />
            <h3 class="font-display text-lg font-bold text-white">Harmoni &amp; Lagu Natal</h3>
          </div>
          <p class="text-sm text-slate-300 leading-relaxed">
            Nikmati ratusan lagu Natal, instrumental, piano, serta lagu Batak di halaman Christmas Music lengkap dengan pemutar YouTube dan efek suara lonceng.
          </p>
        </div>

        <div class="glass-panel rounded-3xl p-6 space-y-2">
          <div class="flex items-center gap-2.5 text-[#f6e07d]">
            <Trees class="w-5 h-5" />
            <h3 class="font-display text-lg font-bold text-white">Keajaiban Pohon Natal 3D</h3>
          </div>
          <p class="text-sm text-slate-300 leading-relaxed">
            Putar pohon Natal 3D interaktif, ubah mode lampu Natal, ketuk ornamen untuk membunyikan lonceng, dan mainkan medley Natal langsung dari pohon.
          </p>
        </div>

        <div class="glass-panel rounded-3xl p-6 space-y-2">
          <div class="flex items-center gap-2.5 text-rose-400">
            <Heart class="w-5 h-5" />
            <h3 class="font-display text-lg font-bold text-white">Harapan &amp; Awal Baru 2027</h3>
          </div>
          <p class="text-sm text-slate-300 leading-relaxed">
            Simpan daftar hadiah Natal Anda dalam Rupiah dan rayakan pergantian Tahun Baru 2027 dengan kembang api, confetti, dan countdown waktu nyata.
          </p>
        </div>
      </div>
    </section>

    <!-- Quick Navigation Links -->
    <section class="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div>
        <h2 class="font-display text-xl font-bold text-gold-gradient">
          Siap Menjelajahi Seluruh Halaman?
        </h2>
        <p class="text-sm text-slate-300 mt-1">
          Kunjungi langsung Pohon Natal 3D, Ruang Musik Natal, atau Countdown Tahun Baru 2027.
        </p>
      </div>
      <div class="flex flex-wrap gap-2.5">
        <RouterLink
          to="/3d-tree"
          class="px-4 py-2.5 rounded-xl bg-[#0f3d2e] hover:bg-[#165b44] border border-[#d4af37]/35 text-sm font-semibold text-[#fef3c7] transition"
        >
          Pohon 3D
        </RouterLink>
        <RouterLink
          to="/music"
          class="px-4 py-2.5 rounded-xl bg-[#b91c1c] hover:bg-[#dc2626] text-sm font-semibold text-white transition"
        >
          Musik Natal
        </RouterLink>
        <RouterLink
          to="/new-year"
          class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#f6e07d] text-[#050b18] text-sm font-semibold transition"
        >
          Tahun Baru 2027
        </RouterLink>
      </div>
    </section>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { Sparkles, Bell, Image, Music, Trees, Heart, Instagram } from 'lucide-vue-next'
import { useChristmasAudio } from '@/composables/useChristmasAudio'

const { playMagicalChime, playChristmasBell } = useChristmasAudio()

function playBlessingChime() {
  playChristmasBell()
  setTimeout(playMagicalChime, 180)
}
</script>
