<template>
  <div class="space-y-6">
    <!-- Search & Category Controls -->
    <div class="glass-panel rounded-3xl p-5 sm:p-6 relative z-30">
      <form @submit.prevent="performSearch(searchQuery)" class="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
        <div class="relative flex-1">
          <Search class="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Cari lagu Natal, lagu Batak, instrumental, piano..."
            class="w-full min-h-[48px] pl-11 pr-4 py-3 rounded-xl bg-[#050b18]/85 border border-[#d4af37]/30 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#f6e07d]"
          />
        </div>
        <button
          type="submit"
          :disabled="isLoading"
          class="relative z-30 min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#f6e07d] text-[#050b18] font-bold text-sm hover:brightness-110 active:scale-95 transition disabled:opacity-60 cursor-pointer shrink-0 shadow-[0_0_18px_rgba(212,175,55,0.3)]"
        >
          <Search class="w-4 h-4" />
          <span>{{ isLoading ? 'Mencari...' : 'Cari di YouTube' }}</span>
        </button>
      </form>

      <!-- Quick Category Filters & 600+ Loader -->
      <div class="mt-4 flex flex-wrap items-center gap-2">
        <button
          v-for="cat in categories"
          :key="cat.id"
          type="button"
          @click="selectCategory(cat)"
          class="px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer"
          :class="
            activeCategory === cat.id
              ? 'bg-[#b91c1c] text-white shadow-[0_0_14px_rgba(185,28,28,0.45)]'
              : 'bg-white/8 text-slate-200 hover:bg-white/15 border border-white/10'
          "
        >
          {{ cat.label }}
        </button>

        <button
          type="button"
          @click="load600PlusSongs"
          :disabled="isLoading600"
          class="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#0f3d2e] hover:bg-[#165b44] text-[#f6e07d] border border-[#d4af37]/40 transition cursor-pointer disabled:opacity-60"
        >
          {{ isLoading600 ? `Memuat (${tracks.length}/600+)...` : 'Muat 600+ Lagu Natal' }}
        </button>

        <span class="ml-auto text-[11px] text-slate-400">
          Sumber: <strong class="text-[#f6e07d]">{{ sourceLabel }}</strong>
        </span>
      </div>
    </div>

    <!-- Player + Playlist Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <!-- Embedded YouTube Player & Controls -->
      <div class="lg:col-span-7 glass-panel rounded-3xl p-4 sm:p-6">
        <div class="relative aspect-video w-full rounded-2xl overflow-hidden bg-black/80 border border-white/10">
          <div id="yt-christmas-player" class="w-full h-full"></div>
          <div
            v-if="!currentTrack"
            class="absolute inset-0 flex flex-col items-center justify-center text-center p-6 bg-[#050b18]/90"
          >
            <Music2 class="w-12 h-12 text-[#f6e07d] mb-3" />
            <p class="font-display text-lg text-white">Pilih Lagu Natal</p>
            <p class="text-xs text-slate-400 mt-1">
              Klik salah satu lagu dari daftar putar untuk memulai (tidak putar otomatis).
            </p>
          </div>
        </div>

        <!-- Embed Error Fallback Banner -->
        <div
          v-if="playerErrorMsg && currentTrack"
          class="mt-3 px-4 py-2.5 rounded-xl bg-amber-500/15 border border-amber-400/35 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-200"
        >
          <span>{{ playerErrorMsg }}</span>
          <div class="flex items-center gap-2">
            <a
              :href="`https://www.youtube.com/watch?v=${currentTrack.id}`"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#b91c1c] text-white font-semibold hover:bg-[#dc2626] transition"
            >
              <ExternalLink class="w-3.5 h-3.5" />
              Tonton di YouTube
            </a>
            <button
              type="button"
              @click="nextTrack"
              class="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              Lewati Lagu
            </button>
          </div>
        </div>

        <!-- Track Info & Custom Controls -->
        <div class="mt-5">
          <div class="flex items-start justify-between gap-4">
            <div class="min-w-0 flex-1">
              <p class="text-xs uppercase tracking-widest text-[#f6e07d] font-semibold">
                Sedang Dipilih
              </p>
              <h3 class="text-base sm:text-lg font-bold text-white truncate mt-0.5">
                {{ currentTrack ? currentTrack.title : 'Siap memutar musik Natal' }}
              </h3>
              <p class="text-xs text-slate-300/80 truncate">
                {{ currentTrack ? currentTrack.channel : 'YouTube IFrame Player API' }}
              </p>
            </div>

            <a
              v-if="currentTrack"
              :href="`https://www.youtube.com/watch?v=${currentTrack.id}`"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/8 hover:bg-white/15 border border-white/10 text-xs text-slate-200 shrink-0 transition"
            >
              <ExternalLink class="w-3.5 h-3.5 text-[#f6e07d]" />
              YouTube
            </a>
          </div>

          <!-- Transport & Volume Controls -->
          <div class="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div class="flex items-center gap-2.5">
              <button
                type="button"
                @click="prevTrack"
                aria-label="Lagu sebelumnya"
                class="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition cursor-pointer"
              >
                <SkipBack class="w-4 h-4" />
              </button>

              <button
                type="button"
                @click="togglePlayPause"
                class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#f6e07d] text-[#050b18] font-semibold text-sm hover:brightness-105 transition cursor-pointer"
              >
                <Pause v-if="isPlaying" class="w-4 h-4" />
                <Play v-else class="w-4 h-4" />
                <span>{{ isPlaying ? 'Jeda' : 'Putar' }}</span>
              </button>

              <button
                type="button"
                @click="nextTrack"
                aria-label="Lagu berikutnya"
                class="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition cursor-pointer"
              >
                <SkipForward class="w-4 h-4" />
              </button>
            </div>

            <!-- Volume Slider -->
            <div class="flex items-center gap-2.5 min-w-[160px]">
              <Volume2 class="w-4 h-4 text-[#f6e07d] shrink-0" />
              <input
                v-model.number="volume"
                type="range"
                min="0"
                max="100"
                aria-label="Player volume"
                @input="updateVolume"
                class="w-full accent-[#d4af37] cursor-pointer"
              />
              <span class="text-xs text-slate-300 w-8 text-right tabular-nums">{{ volume }}%</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Playlist Results -->
      <div class="lg:col-span-5 glass-panel rounded-3xl p-4 sm:p-5">
        <div class="flex items-center justify-between mb-3 gap-2">
          <h4 class="font-display text-base font-bold text-[#f6e07d]">
            Daftar Putar Natal ({{ tracks.length }} lagu)
          </h4>
          <button
            v-if="hasMorePages"
            type="button"
            @click="loadMoreResults"
            :disabled="isLoading"
            class="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs text-[#f6e07d] cursor-pointer disabled:opacity-50"
          >
            + Muat Lagi
          </button>
        </div>

        <div class="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
          <button
            v-for="(track, index) in tracks"
            :key="`${track.id}-${index}`"
            type="button"
            @click="playTrackAtIndex(index)"
            class="w-full text-left flex items-center gap-3 p-2.5 rounded-2xl transition cursor-pointer border"
            :class="
              currentIndex === index
                ? 'bg-[#d4af37]/15 border-[#d4af37]/45'
                : 'bg-white/[0.03] hover:bg-white/[0.08] border-transparent'
            "
          >
            <img
              :src="track.thumbnail"
              :alt="track.title"
              loading="lazy"
              class="w-24 h-14 object-cover rounded-xl shrink-0 bg-slate-900"
            />
            <div class="min-w-0 flex-1">
              <p class="text-xs sm:text-sm font-semibold text-white line-clamp-2 leading-snug">
                {{ track.title }}
              </p>
              <p class="text-[11px] text-slate-400 mt-1 truncate">
                {{ track.channel }}
              </p>
            </div>
            <Play
              class="w-4 h-4 shrink-0"
              :class="currentIndex === index ? 'text-[#f6e07d]' : 'text-slate-400'"
            />
          </button>

          <p v-if="tracks.length === 0 && !isLoading" class="text-center text-sm text-slate-400 py-8">
            Tidak ada lagu yang cocok. Coba kata kunci Natal atau lagu Batak lainnya.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import {
  Search,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  Music2,
  ExternalLink
} from 'lucide-vue-next'
import christmasSongs from '@/data/christmasSongs.json'

const categories = [
  { id: 'all', label: `Semua Lagu (${christmasSongs.length})`, query: 'Christmas music' },
  { id: 'batak', label: 'Lagu Batak', query: 'lagu natal batak' },
  { id: 'songs', label: 'Lagu Natal', query: 'Christmas songs classics' },
  { id: 'instrumental', label: 'Instrumental Natal', query: 'Christmas instrumental music' },
  { id: 'piano', label: 'Piano Natal', query: 'Christmas piano relaxing' },
  { id: 'playlist', label: 'Playlist Natal', query: 'Cozy Christmas fireplace jazz playlist' }
]

const curatedCatalog = christmasSongs

const searchQuery = ref('')
const activeCategory = ref('all')
const tracks = ref([...curatedCatalog])
const currentIndex = ref(0)
const isPlaying = ref(false)
const isLoading = ref(false)
const isLoading600 = ref(false)
const volume = ref(75)
const sourceLabel = ref('Koleksi Lagu Natal & Batak')
const playerErrorMsg = ref('')
const nextPageToken = ref(null)
const currentPage = ref(1)

const currentTrack = computed(() => tracks.value[currentIndex.value] || null)
const hasMorePages = computed(() => Boolean(nextPageToken.value) || currentPage.value < 20)

let ytPlayer = null
let playerReady = false

const invidiousMirrors = [
  'https://inv.nadeko.net',
  'https://invidious.nerdvpn.de',
  'https://vid.puffyan.us',
  'https://invidious.jing.rocks'
]

function loadYouTubeIframeAPI() {
  return new Promise((resolve) => {
    if (window.YT && window.YT.Player) {
      resolve()
      return
    }
    const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]')
    if (!existing) {
      const tag = document.createElement('script')
      tag.src = 'https://www.youtube.com/iframe_api'
      document.head.appendChild(tag)
    }
    const prev = window.onYouTubeIframeAPIReady
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prev === 'function') prev()
      resolve()
    }
  })
}

async function initPlayer() {
  await loadYouTubeIframeAPI()
  const initialVideoId = currentTrack.value?.id || 'yXQViqx6GMY'

  ytPlayer = new window.YT.Player('yt-christmas-player', {
    videoId: initialVideoId,
    playerVars: {
      autoplay: 0, // Never autoplay without user consent
      rel: 0,
      modestbranding: 1,
      origin: window.location.origin
    },
    events: {
      onReady: () => {
        playerReady = true
        ytPlayer.setVolume(volume.value)
      },
      onStateChange: (event) => {
        isPlaying.value = event.data === 1
        if (event.data === 1) {
          playerErrorMsg.value = ''
        }
        if (event.data === 0) {
          nextTrack()
        }
      },
      onError: () => {
        isPlaying.value = false
        playerErrorMsg.value =
          'Video ini membatasi pemutaran sematan (embed). Klik "Tonton di YouTube" atau lewati ke lagu berikutnya.'
      }
    }
  })
}

async function fetchYouTubePage(query, pageToken = null, pageNum = 1) {
  const apiKey = import.meta.env.VITE_YOUTUBE_API_KEY

  if (apiKey) {
    try {
      const url = new URL('https://www.googleapis.com/youtube/v3/search')
      url.searchParams.set('part', 'snippet')
      url.searchParams.set('type', 'video')
      url.searchParams.set('videoEmbeddable', 'true')
      url.searchParams.set('maxResults', '50')
      url.searchParams.set('q', query)
      url.searchParams.set('key', apiKey)
      if (pageToken) url.searchParams.set('pageToken', pageToken)

      const res = await fetch(url.toString())
      if (res.ok) {
        const data = await res.json()
        const items = (data.items || []).map((item) => ({
          id: item.id.videoId,
          title: item.snippet.title,
          channel: item.snippet.channelTitle,
          thumbnail:
            item.snippet.thumbnails?.medium?.url ||
            `https://i.ytimg.com/vi/${item.id.videoId}/mqdefault.jpg`
        }))
        return {
          items,
          nextToken: data.nextPageToken || null,
          source: 'YouTube Data API v3'
        }
      }
    } catch {
      // Fall through to public mirrors
    }
  }

  for (const base of invidiousMirrors) {
    try {
      const res = await fetch(
        `${base}/api/v1/search?q=${encodeURIComponent(query)}&type=video&page=${pageNum}`,
        { signal: AbortSignal.timeout(2500) }
      )
      if (res.ok) {
        const data = await res.json()
        if (Array.isArray(data) && data.length > 0) {
          const items = data
            .filter((item) => item.videoId)
            .map((item) => ({
              id: item.videoId,
              title: item.title,
              channel: item.author || 'YouTube',
              thumbnail: `https://i.ytimg.com/vi/${item.videoId}/mqdefault.jpg`
            }))
          return {
            items,
            nextToken: null,
            source: 'YouTube Live Search'
          }
        }
      }
    } catch {
      // Try next mirror
    }
  }

  return { items: [], nextToken: null, source: 'Curated Christmas Library' }
}

async function performSearch(query) {
  const trimmed = (query || '').trim()
  currentPage.value = 1
  nextPageToken.value = null
  playerErrorMsg.value = ''

  if (!trimmed) {
    tracks.value = [...curatedCatalog]
    currentIndex.value = 0
    activeCategory.value = 'all'
    sourceLabel.value = `Curated Library (${curatedCatalog.length})`
    return
  }

  // Instant local search across 389+ Christmas & Batak songs
  const qLower = trimmed.toLowerCase()
  const localMatches = curatedCatalog.filter(
    (t) =>
      t.title.toLowerCase().includes(qLower) ||
      t.channel.toLowerCase().includes(qLower) ||
      t.category.toLowerCase().includes(qLower)
  )

  if (localMatches.length > 0 && !import.meta.env.VITE_YOUTUBE_API_KEY) {
    tracks.value = localMatches
    currentIndex.value = 0
    sourceLabel.value = `Search Results (${localMatches.length})`
    return
  }

  isLoading.value = true
  const result = await fetchYouTubePage(trimmed, null, 1)
  if (result.items.length > 0) {
    tracks.value = result.items
    nextPageToken.value = result.nextToken
    sourceLabel.value = result.source
    currentIndex.value = 0
  } else {
    tracks.value = localMatches.length > 0 ? localMatches : [...curatedCatalog]
    currentIndex.value = 0
    sourceLabel.value = 'Curated Christmas & Batak Library'
  }
  isLoading.value = false
}

async function loadMoreResults() {
  if (isLoading.value) return
  isLoading.value = true
  currentPage.value += 1
  const trimmed = (searchQuery.value || '').trim() || 'Christmas music'
  const result = await fetchYouTubePage(trimmed, nextPageToken.value, currentPage.value)
  if (result.items.length > 0) {
    const seen = new Set(tracks.value.map((t) => t.id))
    const unique = result.items.filter((t) => !seen.has(t.id))
    tracks.value.push(...unique)
    nextPageToken.value = result.nextToken
    sourceLabel.value = result.source
  }
  isLoading.value = false
}

async function load600PlusSongs() {
  if (isLoading600.value) return
  isLoading600.value = true
  const queries = [
    'Christmas songs classics',
    'Christmas instrumental music',
    'Christmas piano carols',
    'Christmas jazz fireplace',
    'Merry Christmas 2026 playlist',
    'Silent Night O Holy Night choir',
    'Pentatonix Christmas songs',
    'Michael Buble Christmas album',
    'Relaxing Christmas music',
    'Happy New Year 2027 party music',
    'Christmas lofi chill',
    'Traditional Christmas hymns'
  ]

  const seen = new Set(tracks.value.map((t) => t.id))
  for (const q of queries) {
    if (tracks.value.length >= 600) break
    for (let page = 1; page <= 3; page++) {
      if (tracks.value.length >= 600) break
      const res = await fetchYouTubePage(q, null, page)
      if (res.items.length === 0) break
      for (const item of res.items) {
        if (!seen.has(item.id)) {
          seen.add(item.id)
          tracks.value.push(item)
        }
      }
      sourceLabel.value = res.source
    }
  }
  isLoading600.value = false
}

function selectCategory(cat) {
  activeCategory.value = cat.id
  searchQuery.value = cat.query
  if (cat.id === 'all') {
    tracks.value = [...curatedCatalog]
    currentIndex.value = 0
    sourceLabel.value = 'Curated Christmas Library (333)'
    return
  }
  const byCategory = curatedCatalog.filter((t) => t.category === cat.id)
  if (byCategory.length > 0 && !import.meta.env.VITE_YOUTUBE_API_KEY) {
    tracks.value = byCategory
    currentIndex.value = 0
    sourceLabel.value = `Curated ${cat.label} (${byCategory.length})`
    return
  }
  performSearch(cat.query)
}

function playTrackAtIndex(index) {
  currentIndex.value = index
  playerErrorMsg.value = ''
  const track = tracks.value[index]
  if (!track) return
  if (playerReady && ytPlayer && typeof ytPlayer.loadVideoById === 'function') {
    ytPlayer.loadVideoById(track.id)
    isPlaying.value = true
  }
}

function togglePlayPause() {
  if (!playerReady || !ytPlayer) return
  if (isPlaying.value) {
    ytPlayer.pauseVideo()
  } else {
    ytPlayer.playVideo()
  }
}

function nextTrack() {
  if (tracks.value.length === 0) return
  const next = (currentIndex.value + 1) % tracks.value.length
  playTrackAtIndex(next)
}

function prevTrack() {
  if (tracks.value.length === 0) return
  const prev = (currentIndex.value - 1 + tracks.value.length) % tracks.value.length
  playTrackAtIndex(prev)
}

function updateVolume() {
  if (playerReady && ytPlayer && typeof ytPlayer.setVolume === 'function') {
    ytPlayer.setVolume(volume.value)
  }
}

onMounted(() => {
  initPlayer()
})

onUnmounted(() => {
  if (ytPlayer && typeof ytPlayer.destroy === 'function') {
    ytPlayer.destroy()
    ytPlayer = null
  }
})
</script>
