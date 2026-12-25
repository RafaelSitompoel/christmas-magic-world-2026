<template>
  <header
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
      isScrolled
        ? 'bg-[#050b18]/85 backdrop-blur-xl border-b border-[#d4af37]/25 shadow-[0_10px_35px_rgba(0,0,0,0.45)] py-2.5'
        : 'bg-transparent py-4'
    ]"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
      <!-- Brand Logo -->
      <RouterLink
        to="/"
        class="flex items-center gap-2.5 group shrink-0"
        @click="playOrnamentClick"
      >
        <div
          class="w-10 h-10 rounded-xl bg-gradient-to-br from-[#b91c1c] via-[#0f3d2e] to-[#d4af37] p-[1px] shadow-lg group-hover:scale-105 transition-transform"
        >
          <div class="w-full h-full rounded-[11px] bg-[#071326] flex items-center justify-center">
            <Sparkles class="w-5 h-5 text-[#f6e07d]" />
          </div>
        </div>
        <div class="leading-tight">
          <span class="font-display text-sm sm:text-base font-bold tracking-wider text-gold-gradient block">
            WONDERLAND
          </span>
          <span class="text-[10px] tracking-[0.26em] uppercase text-slate-300/80 block">
            Natal 2026
          </span>
        </div>
      </RouterLink>

      <!-- Desktop Navigation -->
      <nav class="hidden xl:flex items-center gap-1" aria-label="Primary Navigation">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          @click="playOrnamentClick"
          class="px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap"
          :class="
            route.path === item.to
              ? 'text-[#f6e07d] bg-[#d4af37]/15 border border-[#d4af37]/35 shadow-[0_0_15px_rgba(212,175,55,0.18)]'
              : 'text-slate-200/85 hover:text-[#f6e07d] hover:bg-white/5 border border-transparent'
          "
        >
          {{ item.label }}
        </RouterLink>
      </nav>

      <!-- Right Controls: Sound Toggle + Mobile Hamburger -->
      <div class="flex items-center gap-2.5">
        <button
          type="button"
          @click="toggleMute"
          :aria-label="isMuted ? 'Aktifkan suara Natal' : 'Bisukan suara Natal'"
          class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#d4af37]/30 bg-[#0b1730]/75 hover:bg-[#132549] text-xs font-medium text-[#f6e07d] transition-colors cursor-pointer"
        >
          <VolumeX v-if="isMuted" class="w-4 h-4 text-rose-400" />
          <Volume2 v-else class="w-4 h-4 text-[#f6e07d]" />
          <span class="hidden sm:inline">{{ isMuted ? 'Bisu' : 'Suara Aktif' }}</span>
        </button>

        <button
          type="button"
          @click="isMobileMenuOpen = !isMobileMenuOpen"
          :aria-expanded="isMobileMenuOpen"
          aria-label="Toggle mobile navigation menu"
          class="xl:hidden w-11 h-11 rounded-xl border border-[#d4af37]/30 bg-[#0b1730]/85 flex items-center justify-center text-[#f6e07d] hover:bg-[#132549] transition-colors cursor-pointer relative z-50"
        >
          <X v-if="isMobileMenuOpen" class="w-5 h-5" />
          <Menu v-else class="w-5 h-5" />
        </button>
      </div>
    </div>
  </header>

  <!-- Full-Screen Mobile Menu / Sidebar (Teleported to body so header backdrop-blur never clips fixed positioning) -->
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 translate-x-full"
      enter-to-class="opacity-100 translate-x-0"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 translate-x-0"
      leave-to-class="opacity-0 translate-x-full"
    >
      <div
        v-if="isMobileMenuOpen"
        class="xl:hidden fixed inset-0 z-[70] bg-[#050b18]/95 backdrop-blur-2xl flex flex-col overflow-y-auto"
      >
        <div class="flex items-center justify-between px-5 py-4 border-b border-[#d4af37]/20">
          <span class="font-display text-base font-bold text-gold-gradient">
            Christmas Wonderland
          </span>
          <button
            type="button"
            @click="isMobileMenuOpen = false"
            aria-label="Close mobile menu"
            class="w-10 h-10 rounded-xl border border-[#d4af37]/30 bg-[#0b1730] flex items-center justify-center text-[#f6e07d] cursor-pointer"
          >
            <X class="w-5 h-5" />
          </button>
        </div>

        <nav class="max-w-lg w-full mx-auto px-5 py-6 flex flex-col gap-2.5 flex-1" aria-label="Mobile Navigation">
          <RouterLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            @click="handleMobileSelect"
            class="flex items-center justify-between px-5 py-4 rounded-2xl text-base font-medium transition-all"
            :class="
              route.path === item.to
                ? 'bg-gradient-to-r from-[#b91c1c]/35 via-[#0f3d2e]/45 to-[#d4af37]/25 text-[#f6e07d] border border-[#d4af37]/40'
                : 'bg-white/[0.04] text-slate-200 hover:bg-white/[0.09] border border-white/10'
            "
          >
            <span>{{ item.label }}</span>
            <ChevronRight class="w-4 h-4 opacity-70" />
          </RouterLink>
        </nav>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { Menu, X, Sparkles, Volume2, VolumeX, ChevronRight } from 'lucide-vue-next'
import { useChristmasAudio } from '@/composables/useChristmasAudio'

const route = useRoute()
const { isMuted, toggleMute, playOrnamentClick } = useChristmasAudio()

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const navItems = [
  { label: 'Beranda', to: '/' },
  { label: 'Dunia Natal', to: '/christmas-world' },
  { label: 'Pohon Natal 3D', to: '/3d-tree' },
  { label: 'Musik Natal', to: '/music' },
  { label: 'Galeri', to: '/gallery' },
  { label: 'Wishlist Saya', to: '/wishlist' },
  { label: 'Tahun Baru 2027', to: '/new-year' },
  { label: 'Tentang', to: '/about' }
]

function handleScroll() {
  isScrolled.value = window.scrollY > 24
}

function handleMobileSelect() {
  playOrnamentClick()
  isMobileMenuOpen.value = false
}

watch(
  () => route.path,
  () => {
    isMobileMenuOpen.value = false
  }
)

watch(isMobileMenuOpen, (open) => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = open ? 'hidden' : ''
  }
})

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
})
</script>
