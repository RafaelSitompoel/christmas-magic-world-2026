<template>
  <div class="pt-28 pb-16 px-4 sm:px-6 max-w-7xl mx-auto">
    <div class="text-center max-w-2xl mx-auto mb-10">
      <span class="text-xs uppercase tracking-[0.28em] text-[#f6e07d] font-semibold">
        Kenangan Natal &amp; Tahun Baru
      </span>
      <h1 class="font-display text-4xl sm:text-5xl font-bold text-gold-gradient mt-2">
        Galeri Foto Pribadi
      </h1>
      <p class="text-slate-300 mt-3 text-sm sm:text-base">
        Momen spesial yang terabadikan di tahun 2026. Klik foto mana saja untuk melihat ukuran penuh.
      </p>
    </div>

    <!-- Category Filter Pills -->
    <div class="flex flex-wrap items-center justify-center gap-2.5 mb-10">
      <button
        v-for="cat in categories"
        :key="cat"
        type="button"
        @click="selectCategory(cat)"
        class="px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition cursor-pointer"
        :class="
          selectedCategory === cat
            ? 'bg-gradient-to-r from-[#d4af37] to-[#f6e07d] text-[#050b18] font-semibold shadow-[0_0_18px_rgba(212,175,55,0.35)]'
            : 'bg-white/8 text-slate-200 hover:bg-white/15 border border-white/10'
        "
      >
        {{ cat }}
      </button>
    </div>

    <!-- Responsive 3-Column Photo Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <figure
        v-for="(item, idx) in filteredImages"
        :key="item.id"
        @click="openLightbox(idx)"
        class="glass-panel rounded-3xl overflow-hidden group cursor-pointer hover:border-[#d4af37]/55 transition"
      >
        <div class="relative aspect-[3/4] overflow-hidden bg-[#081328]">
          <img
            :src="item.url"
            :alt="item.title"
            loading="lazy"
            class="w-full h-full object-cover object-top group-hover:scale-105 transition duration-700"
          />
          <div
            class="absolute inset-0 bg-gradient-to-t from-[#050b18]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-5"
          >
            <span class="text-[11px] uppercase tracking-widest text-[#f6e07d] font-semibold">
              {{ item.category }}
            </span>
            <h3 class="font-display text-lg font-bold text-white mt-0.5">
              {{ item.title }}
            </h3>
          </div>
        </div>
      </figure>
    </div>

    <!-- Lightbox Modal -->
    <Teleport to="body">
      <div
        v-if="lightboxIndex !== null"
        class="fixed inset-0 z-[80] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
        @click.self="closeLightbox"
      >
        <button
          type="button"
          @click="closeLightbox"
          aria-label="Close lightbox"
          class="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
        >
          <X class="w-5 h-5" />
        </button>

        <button
          type="button"
          @click="prevImage"
          aria-label="Previous image"
          class="absolute left-3 sm:left-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
        >
          <ChevronLeft class="w-6 h-6" />
        </button>

        <div v-if="activeImage" class="max-w-3xl w-full text-center">
          <img
            :src="activeImage.url"
            :alt="activeImage.title"
            class="max-h-[78vh] w-auto mx-auto rounded-2xl shadow-2xl border border-[#d4af37]/30"
          />
          <div class="mt-4">
            <span class="text-xs uppercase tracking-[0.25em] text-[#f6e07d]">
              {{ activeImage.category }}
            </span>
            <h3 class="font-display text-xl sm:text-2xl font-bold text-white mt-1">
              {{ activeImage.title }}
            </h3>
          </div>
        </div>

        <button
          type="button"
          @click="nextImage"
          aria-label="Next image"
          class="absolute right-3 sm:right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
        >
          <ChevronRight class="w-6 h-6" />
        </button>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { X, ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { useChristmasAudio } from '@/composables/useChristmasAudio'
import photo1 from '@/assets/gallery/photo-1.jpg'
import photo2 from '@/assets/gallery/photo-2.jpg'
import photo3 from '@/assets/gallery/photo-3.jpg'

const { playOrnamentClick } = useChristmasAudio()

const categories = ['Semua', 'Potret Formal', 'Momen Kampus', 'Musik & Panggung']

const galleryItems = [
  {
    id: 'user-1',
    title: 'Potret Gala Natal',
    category: 'Potret Formal',
    url: photo1
  },
  {
    id: 'user-2',
    title: 'Momen Kampus STT Trinity',
    category: 'Momen Kampus',
    url: photo2
  },
  {
    id: 'user-3',
    title: 'Penampilan Musik Taganing',
    category: 'Musik & Panggung',
    url: photo3
  }
]

const selectedCategory = ref('Semua')
const lightboxIndex = ref(null)

const filteredImages = computed(() =>
  selectedCategory.value === 'Semua'
    ? galleryItems
    : galleryItems.filter((i) => i.category === selectedCategory.value)
)

const activeImage = computed(() =>
  lightboxIndex.value !== null ? filteredImages.value[lightboxIndex.value] : null
)

function selectCategory(cat) {
  selectedCategory.value = cat
  lightboxIndex.value = null
  playOrnamentClick()
}

function openLightbox(idx) {
  lightboxIndex.value = idx
  playOrnamentClick()
}

function closeLightbox() {
  lightboxIndex.value = null
}

function nextImage() {
  if (filteredImages.value.length === 0) return
  lightboxIndex.value = (lightboxIndex.value + 1) % filteredImages.value.length
}

function prevImage() {
  if (filteredImages.value.length === 0) return
  lightboxIndex.value =
    (lightboxIndex.value - 1 + filteredImages.value.length) % filteredImages.value.length
}

function handleKey(e) {
  if (lightboxIndex.value === null) return
  if (e.key === 'Escape') closeLightbox()
  if (e.key === 'ArrowRight') nextImage()
  if (e.key === 'ArrowLeft') prevImage()
}

onMounted(() => {
  window.addEventListener('keydown', handleKey)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKey)
})
</script>
