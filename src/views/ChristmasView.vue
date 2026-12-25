<template>
  <div ref="worldRef" class="pt-28 pb-16 px-4 sm:px-6 max-w-7xl mx-auto space-y-20">
    <!-- Header -->
    <section class="text-center max-w-3xl mx-auto">
      <span class="world-reveal text-xs uppercase tracking-[0.28em] text-[#f6e07d] font-semibold">
        Perjalanan Parallax Sinematik
      </span>
      <h1 class="world-reveal font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-gold-gradient mt-3">
        Selamat Datang di Dunia Natal
      </h1>
      <p class="world-reveal text-slate-300 text-base sm:text-lg mt-4 leading-relaxed">
        Tempat puncak pegunungan bersalju bertemu cahaya perapian yang hangat, pohon cemara berkilau, dan semangat abadi Natal 2026.
      </p>
    </section>

    <!-- Story Chapters with Different Scroll Animations -->
    <section class="space-y-16">
      <article
        v-for="(chapter, idx) in chapters"
        :key="chapter.title"
        class="chapter-row grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
      >
        <div
          class="lg:col-span-6 overflow-hidden rounded-3xl glass-panel p-2"
          :class="idx % 2 === 1 ? 'lg:order-2' : ''"
        >
          <img
            :src="chapter.image"
            :alt="chapter.title"
            loading="lazy"
            class="chapter-img w-full h-72 sm:h-88 object-cover rounded-2xl"
          />
        </div>

        <div
          class="chapter-text lg:col-span-6 glass-panel rounded-3xl p-7 sm:p-10 space-y-4"
          :class="idx % 2 === 1 ? 'lg:order-1' : ''"
        >
          <div class="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#f6e07d] font-semibold">
            <Sparkles class="w-4 h-4" />
            Bab {{ idx + 1 }}
          </div>
          <h2 class="font-display text-2xl sm:text-3xl font-bold text-white">
            {{ chapter.title }}
          </h2>
          <p class="text-slate-300 leading-relaxed">
            {{ chapter.body }}
          </p>
          <button
            type="button"
            @click="chapter.sound()"
            class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-[#d4af37]/25 border border-[#d4af37]/30 text-xs font-semibold text-[#f6e07d] transition cursor-pointer"
          >
            <Bell class="w-4 h-4" />
            Putar {{ chapter.soundLabel }}
          </button>
        </div>
      </article>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Sparkles, Bell } from 'lucide-vue-next'
import { useChristmasAudio } from '@/composables/useChristmasAudio'
import { useMotionPreference } from '@/composables/useMotionPreference'

gsap.registerPlugin(ScrollTrigger)

const worldRef = ref(null)
const { prefersReducedMotion } = useMotionPreference()
const { playSleighBells, playMagicalChime, playPianoChristmas } = useChristmasAudio()

const chapters = [
  {
    title: 'Hutan Cemara yang Berbisik',
    body: 'Di bawah langit tengah malam bertabur bintang perak, pohon cemara menjulang tinggi diselimuti salju musim dingin yang segar dan cahaya lentera keemasan.',
    image: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=1000&q=80',
    sound: playMagicalChime,
    soundLabel: 'Lonceng Ajaib'
  },
  {
    title: 'Lentera & Lonceng Kereta Salju',
    body: 'Di sepanjang jalanan desa berbatu, pita merah hangat dan lonceng kuningan menggema di udara Desember yang sejuk saat keluarga berkumpul bersama.',
    image: 'https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=1000&q=80',
    sound: playSleighBells,
    soundLabel: 'Lonceng Kereta Salju'
  },
  {
    title: 'Kidung Lilin & Malam Pergantian Tahun',
    body: 'Harmoni piano lembut memenuhi ruangan sementara hitung mundur menuju 1 Januari 2027 membawa harapan, rasa syukur, dan awal baru yang cerah.',
    image: 'https://images.unsplash.com/photo-1482517967863-00e15c9b44be?auto=format&fit=crop&w=1000&q=80',
    sound: playPianoChristmas,
    soundLabel: 'Piano Natal'
  }
]

let ctx = null

onMounted(() => {
  if (prefersReducedMotion.value || !worldRef.value) return
  ctx = gsap.context(() => {
    gsap.from('.world-reveal', {
      y: 26,
      opacity: 0,
      duration: 0.9,
      stagger: 0.12,
      ease: 'power3.out'
    })

    gsap.utils.toArray('.chapter-row').forEach((row) => {
      const img = row.querySelector('.chapter-img')
      const text = row.querySelector('.chapter-text')

      gsap.from(img, {
        scale: 1.08,
        opacity: 0,
        duration: 1.0,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: row, start: 'top 95%', once: true }
      })

      gsap.from(text, {
        y: 34,
        opacity: 0,
        duration: 0.95,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: row, start: 'top 95%', once: true }
      })
    })
  }, worldRef.value)

  setTimeout(() => {
    ScrollTrigger.refresh()
  }, 350)
})

onUnmounted(() => {
  if (ctx) ctx.revert()
})
</script>
