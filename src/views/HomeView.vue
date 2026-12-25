<template>
  <div ref="pageRef" class="relative overflow-hidden">
    <!-- SECTION 1: CINEMATIC HERO WITH MULTI-LAYER PARALLAX -->
    <section class="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 overflow-hidden">
      <!-- Parallax Background Layer 1: Midnight Aurora Sky -->
      <div
        class="parallax-sky absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,rgba(15,61,46,0.45),transparent_60%),radial-gradient(circle_at_80%_20%,rgba(185,28,28,0.22),transparent_50%)]"
      ></div>

      <!-- Parallax Layer 2: Floating Stars & Decorations -->
      <div class="parallax-decor-1 absolute top-28 left-[8%] text-[#f6e07d]/50 pointer-events-none hidden md:block">
        <Sparkles class="w-10 h-10" />
      </div>
      <div class="parallax-decor-2 absolute top-40 right-[10%] text-rose-400/40 pointer-events-none hidden md:block">
        <Star class="w-12 h-12" />
      </div>

      <!-- Parallax Layer 3: Moving Snowy Mountains SVG -->
      <svg
        class="parallax-mountains-back absolute bottom-0 left-0 w-full h-48 sm:h-64 md:h-80 pointer-events-none opacity-45"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <path
          fill="#0b1f3f"
          d="M0,224L120,176C240,128,480,32,720,64C960,96,1200,256,1320,288L1440,320L1440,320L0,320Z"
        ></path>
      </svg>
      <svg
        class="parallax-mountains-front absolute bottom-0 left-0 w-full h-36 sm:h-48 md:h-60 pointer-events-none opacity-75"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <path
          fill="#061226"
          d="M0,256L160,192C320,128,640,256,960,208C1280,160,1360,96,1440,128L1440,320L0,320Z"
        ></path>
      </svg>

      <!-- Hero Content -->
      <div class="relative z-20 max-w-5xl mx-auto text-center">
        <div
          class="hero-reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-xs sm:text-sm font-medium text-[#f6e07d] mb-6"
        >
          <Sparkles class="w-4 h-4" />
          <span>Selamat Natal 2026 &amp; Selamat Tahun Baru 2027</span>
        </div>

        <h1
          class="hero-reveal font-display text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-gold-gradient glow-text-gold leading-[1.08]"
        >
          Christmas Wonderland 2026
        </h1>

        <p
          class="hero-reveal font-serif-elegant italic text-xl sm:text-2xl lg:text-3xl text-slate-200/90 mt-5 max-w-3xl mx-auto"
        >
          Masuki negeri keajaiban musim dingin yang sinematik dengan pohon cemara 3D bercahaya, lagu Natal abadi, dan kemeriahan malam Tahun Baru 2027.
        </p>

        <div class="hero-reveal mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <RouterLink
            to="/3d-tree"
            @click="playMagicalChime"
            class="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#d4af37] to-[#f6e07d] text-[#050b18] font-bold text-sm sm:text-base glow-gold hover:scale-[1.02] transition"
          >
            <Trees class="w-5 h-5" />
            Jelajahi Pohon 3D
          </RouterLink>

          <RouterLink
            to="/new-year"
            @click="playChristmasBell"
            class="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-[#b91c1c] hover:bg-[#dc2626] text-white font-bold text-sm sm:text-base glow-red hover:scale-[1.02] transition"
          >
            <PartyPopper class="w-5 h-5" />
            Hitung Mundur 2027
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- SECTION 2: INTERACTIVE 3D TREE WITH DEPTH PARALLAX -->
    <section class="relative z-20 py-16 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <div class="scroll-fade-up text-center max-w-2xl mx-auto mb-10">
        <span class="text-xs uppercase tracking-[0.28em] text-[#f6e07d] font-semibold">
          Three.js WebGL Waktu Nyata
        </span>
        <h2 class="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-2">
          Pohon Natal 3D Interaktif
        </h2>
        <p class="text-slate-300/85 text-sm sm:text-base mt-3">
          Seret untuk memutar di komputer atau layar sentuh, ketuk bintang puncak atau ornamen untuk lonceng Natal, lalu atur lampu dan lagu pohon di bawah ini.
        </p>
      </div>

      <div class="parallax-tree-wrap">
        <ChristmasTree3D />
      </div>
    </section>

    <!-- SECTION 3: COUNTDOWN & 40-MINUTE TIMER -->
    <section class="relative z-20 py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto space-y-10">
      <div class="scroll-scale-in text-center max-w-2xl mx-auto">
        <span class="text-xs uppercase tracking-[0.28em] text-rose-400 font-semibold">
          Tengah Malam 1 Januari 2027
        </span>
        <h2 class="font-display text-3xl sm:text-4xl font-bold text-gold-gradient mt-2">
          Hitung Mundur Tahun Baru 2027
        </h2>
      </div>

      <div class="scroll-fade-up">
        <Countdown />
      </div>

      <div class="scroll-fade-up">
        <Timer40Minutes />
      </div>
    </section>

    <!-- SECTION 4: CHRISTMAS SOUND EFFECTS SOUNDBOARD -->
    <section class="relative z-20 py-16 px-4 sm:px-6 max-w-6xl mx-auto">
      <div class="glass-panel rounded-3xl p-6 sm:p-10">
        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <span class="text-xs uppercase tracking-[0.25em] text-[#f6e07d] font-semibold">
              Sintesis Web Audio
            </span>
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
              Efek Suara Natal &amp; Tahun Baru
            </h2>
          </div>
          <button
            type="button"
            @click="toggleMute"
            class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#d4af37]/35 bg-white/5 hover:bg-white/10 text-sm text-[#f6e07d] cursor-pointer w-fit"
          >
            <VolumeX v-if="isMuted" class="w-4 h-4 text-rose-400" />
            <Volume2 v-else class="w-4 h-4" />
            {{ isMuted ? 'Suara Dibisukan (Klik untuk Aktifkan)' : 'Suara Aktif' }}
          </button>
        </div>

        <div class="stagger-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          <button
            v-for="sfx in soundButtons"
            :key="sfx.label"
            type="button"
            @click="sfx.action"
            class="stagger-card glass-emerald rounded-2xl p-4 text-left hover:border-[#f6e07d]/60 hover:-translate-y-1 transition cursor-pointer"
          >
            <component :is="sfx.icon" class="w-6 h-6 text-[#f6e07d] mb-2.5" />
            <h3 class="font-semibold text-sm text-white">{{ sfx.label }}</h3>
            <p class="text-xs text-slate-300/80 mt-1">{{ sfx.desc }}</p>
          </button>
        </div>
      </div>
    </section>

    <!-- SECTION 5: PORTALS TO ALL WONDERLAND EXPERIENCES -->
    <section class="relative z-20 py-16 px-4 sm:px-6 max-w-7xl mx-auto">
      <div class="scroll-fade-up text-center mb-10">
        <h2 class="font-display text-3xl sm:text-4xl font-bold text-white">
          Jelajahi Setiap Sudut Wonderland
        </h2>
      </div>

      <div class="stagger-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <RouterLink
          v-for="portal in portals"
          :key="portal.to"
          :to="portal.to"
          @click="playOrnamentClick"
          class="stagger-card glass-panel rounded-3xl p-6 hover:border-[#d4af37]/55 hover:-translate-y-1.5 transition group"
        >
          <div
            class="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#b91c1c]/40 to-[#d4af37]/30 border border-[#d4af37]/30 flex items-center justify-center mb-4 group-hover:scale-110 transition"
          >
            <component :is="portal.icon" class="w-6 h-6 text-[#f6e07d]" />
          </div>
          <h3 class="font-display text-lg font-bold text-white">{{ portal.title }}</h3>
          <p class="text-sm text-slate-300/85 mt-2 leading-relaxed">{{ portal.desc }}</p>
        </RouterLink>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Sparkles,
  Star,
  Trees,
  PartyPopper,
  Bell,
  Music,
  Gift,
  Image,
  Volume2,
  VolumeX,
  Wand2,
  Flame
} from 'lucide-vue-next'
import ChristmasTree3D from '@/components/ChristmasTree3D.vue'
import Countdown from '@/components/Countdown.vue'
import Timer40Minutes from '@/components/Timer40Minutes.vue'
import { useChristmasAudio } from '@/composables/useChristmasAudio'
import { useMotionPreference } from '@/composables/useMotionPreference'

gsap.registerPlugin(ScrollTrigger)

const pageRef = ref(null)
const { prefersReducedMotion } = useMotionPreference()
const {
  isMuted,
  toggleMute,
  playChristmasBell,
  playSleighBells,
  playMagicalChime,
  playPianoChristmas,
  playOrnamentClick,
  playFirecrackerString
} = useChristmasAudio()

const soundButtons = [
  { label: 'Lonceng Natal', desc: 'Denting lonceng katedral emas', icon: Bell, action: playChristmasBell },
  { label: 'Lonceng Kereta Salju', desc: 'Gemerincing musim dingin', icon: Sparkles, action: playSleighBells },
  { label: 'Lonceng Ajaib', desc: 'Arpeggio bintang celesta', icon: Wand2, action: playMagicalChime },
  { label: 'Piano Natal', desc: 'Melodi liburan yang hangat', icon: Music, action: playPianoChristmas },
  { label: 'Klik Ornamen', desc: 'Ketukan bola kaca Natal', icon: Star, action: playOrnamentClick },
  { label: 'Mercun / Petasan', desc: 'Rentetan petasan & kembang api', icon: Flame, action: playFirecrackerString }
]

const portals = [
  {
    to: '/christmas-world',
    title: 'Dunia Natal',
    desc: 'Telusuri puncak gunung salju parallax dan kisah musim dingin yang hangat.',
    icon: Trees
  },
  {
    to: '/music',
    title: 'Musik Natal',
    desc: 'Cari dan putar lagu Natal, lagu Batak, piano, dan carol langsung dari YouTube.',
    icon: Music
  },
  {
    to: '/gallery',
    title: 'Galeri Liburan',
    desc: 'Lihat koleksi foto pilihan dengan efek hover dan tampilan lightbox.',
    icon: Image
  },
  {
    to: '/wishlist',
    title: 'Wishlist Saya',
    desc: 'Catat hadiah impian, unggah foto, filter harga (Rp), dan simpan otomatis.',
    icon: Gift
  }
]

let gsapCtx = null

onMounted(() => {
  if (prefersReducedMotion.value || !pageRef.value) return

  gsapCtx = gsap.context(() => {
    // Hero entrance stagger
    gsap.from('.hero-reveal', {
      y: 32,
      opacity: 0,
      duration: 1.05,
      stagger: 0.14,
      ease: 'power3.out'
    })

    // Multi-layer parallax mountains & decor
    gsap.to('.parallax-mountains-back', {
      y: 70,
      ease: 'none',
      scrollTrigger: {
        trigger: pageRef.value,
        start: 'top top',
        end: '+=900',
        scrub: true
      }
    })

    gsap.to('.parallax-mountains-front', {
      y: 35,
      ease: 'none',
      scrollTrigger: {
        trigger: pageRef.value,
        start: 'top top',
        end: '+=900',
        scrub: true
      }
    })

    gsap.to('.parallax-decor-1', {
      y: -90,
      rotation: 45,
      ease: 'none',
      scrollTrigger: { trigger: pageRef.value, start: 'top top', end: '+=1000', scrub: true }
    })

    gsap.to('.parallax-decor-2', {
      y: -65,
      rotation: -35,
      ease: 'none',
      scrollTrigger: { trigger: pageRef.value, start: 'top top', end: '+=1000', scrub: true }
    })

    // Depth movement on 3D tree container
    gsap.fromTo(
      '.parallax-tree-wrap',
      { scale: 0.94, y: 30 },
      {
        scale: 1,
        y: -15,
        ease: 'none',
        scrollTrigger: {
          trigger: '.parallax-tree-wrap',
          start: 'top 85%',
          end: 'bottom 25%',
          scrub: true
        }
      }
    )

    // Scroll fade-up sections
    gsap.utils.toArray('.scroll-fade-up').forEach((el) => {
      gsap.from(el, {
        y: 36,
        opacity: 0,
        duration: 0.95,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 96%',
          once: true
        }
      })
    })

    // Scroll scale-in
    gsap.utils.toArray('.scroll-scale-in').forEach((el) => {
      gsap.from(el, {
        scale: 0.92,
        opacity: 0,
        duration: 0.9,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 96%',
          once: true
        }
      })
    })

    // Stagger grids
    gsap.utils.toArray('.stagger-grid').forEach((grid) => {
      const cards = grid.querySelectorAll('.stagger-card')
      gsap.from(cards, {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: grid,
          start: 'top 96%',
          once: true
        }
      })
    })
  }, pageRef.value)

  setTimeout(() => {
    ScrollTrigger.refresh()
  }, 350)
})

onUnmounted(() => {
  if (gsapCtx) gsapCtx.revert()
})
</script>
