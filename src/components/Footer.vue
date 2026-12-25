<template>
  <footer class="relative z-20 mt-20 border-t border-[#d4af37]/25 bg-[#040914]/95">
    <!-- Animated Christmas Lights -->
    <ChristmasLights :count="28" mode="twinkle" />

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <!-- Brand & Holiday Greeting -->
        <div class="space-y-4">
          <div class="flex items-center gap-3">
            <div
              class="w-11 h-11 rounded-xl bg-gradient-to-br from-[#b91c1c] via-[#0f3d2e] to-[#d4af37] p-[1px]"
            >
              <div class="w-full h-full rounded-[11px] bg-[#071326] flex items-center justify-center">
                <Sparkles class="w-5 h-5 text-[#f6e07d]" />
              </div>
            </div>
            <div>
              <h3 class="font-display text-base font-bold text-gold-gradient">
                Christmas Wonderland
              </h3>
              <p class="text-xs text-slate-400">Edisi 2026 &amp; 2027</p>
            </div>
          </div>
          <p class="text-sm text-slate-300 leading-relaxed">
            <strong class="text-[#f6e07d]">Selamat Natal 2026</strong> &amp;
            <strong class="text-emerald-300">Selamat Tahun Baru 2027</strong>. Perayaan musim dingin sinematik dengan keajaiban 3D interaktif.
          </p>
        </div>

        <!-- Navigation Links -->
        <div>
          <h4 class="font-display text-sm font-bold uppercase tracking-wider text-[#f6e07d] mb-4">
            Navigasi
          </h4>
          <ul class="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
            <li v-for="link in navLinks" :key="link.to">
              <RouterLink
                :to="link.to"
                class="text-slate-300 hover:text-[#f6e07d] transition-colors"
              >
                {{ link.label }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- YouTube Music & Experiences -->
        <div>
          <h4 class="font-display text-sm font-bold uppercase tracking-wider text-[#f6e07d] mb-4">
            Sorotan Liburan
          </h4>
          <ul class="space-y-2.5 text-sm text-slate-300">
            <li>
              <RouterLink to="/music" class="inline-flex items-center gap-2 hover:text-[#f6e07d] transition">
                <Music class="w-4 h-4 text-rose-400" />
                Musik Natal YouTube
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/3d-tree" class="inline-flex items-center gap-2 hover:text-[#f6e07d] transition">
                <Trees class="w-4 h-4 text-emerald-400" />
                Pohon Natal 3D Interaktif
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/new-year" class="inline-flex items-center gap-2 hover:text-[#f6e07d] transition">
                <PartyPopper class="w-4 h-4 text-[#f6e07d]" />
                Kembang Api Tahun Baru 2027
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Social & Back to Top -->
        <div class="flex flex-col justify-between gap-4">
          <div>
            <h4 class="font-display text-sm font-bold uppercase tracking-wider text-[#f6e07d] mb-4">
              Terhubung &amp; Bagikan
            </h4>
            <div class="flex items-center gap-3">
              <a
                href="https://www.youtube.com/results?search_query=christmas+music+2026"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube Christmas Music"
                class="w-10 h-10 rounded-xl bg-white/8 hover:bg-[#b91c1c] border border-white/10 flex items-center justify-center text-slate-200 hover:text-white transition"
              >
                <Youtube class="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/gilbert_prdd?bqrl=MTZ4YmQ0ZHNua21scA=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @gilbert_prdd"
                class="w-10 h-10 rounded-xl bg-white/8 hover:bg-[#d4af37] border border-white/10 flex items-center justify-center text-slate-200 hover:text-[#050b18] transition"
              >
                <Instagram class="w-4 h-4" />
              </a>
              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                class="w-10 h-10 rounded-xl bg-white/8 hover:bg-[#0f3d2e] border border-white/10 flex items-center justify-center text-slate-200 hover:text-white transition"
              >
                <Globe class="w-4 h-4" />
              </a>
            </div>
          </div>

          <button
            type="button"
            @click="scrollToTop"
            class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/8 hover:bg-[#d4af37]/20 border border-[#d4af37]/30 text-xs font-semibold text-[#f6e07d] transition cursor-pointer w-fit"
          >
            <ArrowUp class="w-4 h-4" />
            Kembali ke Atas
          </button>
        </div>
      </div>

      <div class="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
        <p>&copy; Hak Cipta 2026 Christmas Wonderland. Selamat Natal 2026 &amp; Selamat Tahun Baru 2027.</p>
        <p>Dibuat dengan Vue 3, Three.js, GSAP, Lenis &amp; Tailwind CSS.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { Sparkles, Music, Trees, PartyPopper, Youtube, Instagram, Globe, ArrowUp } from 'lucide-vue-next'
import ChristmasLights from '@/components/ChristmasLights.vue'

const navLinks = [
  { label: 'Beranda', to: '/' },
  { label: 'Dunia Natal', to: '/christmas-world' },
  { label: 'Pohon 3D', to: '/3d-tree' },
  { label: 'Musik', to: '/music' },
  { label: 'Galeri', to: '/gallery' },
  { label: 'Wishlist Saya', to: '/wishlist' },
  { label: 'Tahun Baru 2027', to: '/new-year' },
  { label: 'Tentang', to: '/about' }
]

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>
