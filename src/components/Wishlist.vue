<template>
  <div class="space-y-6">
    <!-- Summary & Add Button -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div class="glass-panel rounded-2xl p-5">
        <p class="text-xs uppercase tracking-widest text-slate-400">Total Estimasi Harga</p>
        <p class="font-display text-2xl sm:text-3xl font-bold text-gold-gradient mt-1">
          {{ formatCurrency(totalEstimatedPrice) }}
        </p>
      </div>
      <div class="glass-panel rounded-2xl p-5">
        <p class="text-xs uppercase tracking-widest text-slate-400">Hadiah Sudah Dibeli</p>
        <p class="font-display text-2xl sm:text-3xl font-bold text-emerald-400 mt-1">
          {{ purchasedCount }} / {{ items.length }}
        </p>
      </div>
      <div class="glass-emerald rounded-2xl p-5 flex items-center justify-between gap-3">
        <div>
          <p class="text-xs uppercase tracking-widest text-[#f6e07d]">Tambah Hadiah Baru</p>
          <p class="text-sm text-slate-200 mt-0.5">Simpan harapan Natal 2026</p>
        </div>
        <button
          type="button"
          @click="openCreateModal"
          class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#f6e07d] text-[#050b18] font-semibold text-sm hover:brightness-105 transition cursor-pointer shrink-0"
        >
          <Plus class="w-4 h-4" />
          Tambah Hadiah
        </button>
      </div>
    </div>

    <!-- Search, Filter & Sort Toolbar -->
    <div class="glass-panel rounded-2xl p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
      <div class="relative flex-1">
        <Search class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          v-model="searchTerm"
          type="text"
          placeholder="Cari wishlist berdasarkan nama hadiah atau deskripsi..."
          class="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#050b18]/80 border border-white/10 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#d4af37]"
        />
      </div>

      <div class="flex flex-wrap items-center gap-2.5">
        <select
          v-model="statusFilter"
          aria-label="Filter status wishlist"
          class="px-3.5 py-2.5 rounded-xl bg-[#050b18]/90 border border-white/15 text-sm text-slate-200 focus:outline-none focus:border-[#d4af37]"
        >
          <option value="all">Semua Status</option>
          <option value="pending">Belum Dibeli</option>
          <option value="purchased">Sudah Dibeli</option>
        </select>

        <select
          v-model="sortBy"
          aria-label="Urutkan wishlist berdasarkan harga"
          class="px-3.5 py-2.5 rounded-xl bg-[#050b18]/90 border border-white/15 text-sm text-slate-200 focus:outline-none focus:border-[#d4af37]"
        >
          <option value="newest">Terbaru</option>
          <option value="price-asc">Harga: Terendah ke Tertinggi</option>
          <option value="price-desc">Harga: Tertinggi ke Terendah</option>
        </select>
      </div>
    </div>

    <!-- Wishlist Cards Grid -->
    <div v-if="filteredItems.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      <article
        v-for="item in filteredItems"
        :key="item.id"
        class="glass-panel rounded-3xl overflow-hidden flex flex-col justify-between group hover:border-[#d4af37]/45 transition"
      >
        <div>
          <!-- Image -->
          <div class="relative h-48 bg-[#081328] overflow-hidden">
            <img
              v-if="item.image"
              :src="item.image"
              :alt="item.name"
              class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />
            <div v-else class="w-full h-full flex flex-col items-center justify-center text-slate-500">
              <Gift class="w-10 h-10 text-[#d4af37]/50 mb-1" />
              <span class="text-xs">Belum ada gambar</span>
            </div>

            <!-- Status Badge -->
            <button
              type="button"
              @click="toggleStatus(item.id)"
              class="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md transition cursor-pointer"
              :class="
                item.status === 'purchased'
                  ? 'bg-emerald-500/85 text-white'
                  : 'bg-amber-500/85 text-[#050b18]'
              "
            >
              {{ item.status === 'purchased' ? 'Sudah Dibeli' : 'Belum Dibeli' }}
            </button>
          </div>

          <div class="p-5">
            <div class="flex items-start justify-between gap-2">
              <h3 class="font-display text-lg font-bold text-white leading-snug">
                {{ item.name }}
              </h3>
              <span class="text-sm font-bold text-[#f6e07d] shrink-0">
                {{ formatCurrency(item.price) }}
              </span>
            </div>
            <p class="text-sm text-slate-300/85 mt-2 line-clamp-3">
              {{ item.description || 'Harapan spesial Natal 2026.' }}
            </p>
          </div>
        </div>

        <div class="px-5 pb-5 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
          <button
            type="button"
            @click="toggleStatus(item.id)"
            class="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 hover:text-[#f6e07d] transition cursor-pointer"
          >
            <CheckCircle2 class="w-4 h-4" />
            Tandai {{ item.status === 'purchased' ? 'Belum Dibeli' : 'Sudah Dibeli' }}
          </button>

          <div class="flex items-center gap-1.5">
            <button
              type="button"
              @click="openEditModal(item)"
              aria-label="Edit gift"
              class="p-2 rounded-lg bg-white/8 hover:bg-white/15 text-slate-200 transition cursor-pointer"
            >
              <Pencil class="w-4 h-4" />
            </button>
            <button
              type="button"
              @click="deleteItem(item.id)"
              aria-label="Delete gift"
              class="p-2 rounded-lg bg-rose-500/15 hover:bg-rose-500/30 text-rose-300 transition cursor-pointer"
            >
              <Trash2 class="w-4 h-4" />
            </button>
          </div>
        </div>
      </article>
    </div>

    <div v-else class="glass-panel rounded-3xl p-10 text-center">
      <Gift class="w-12 h-12 text-[#d4af37]/60 mx-auto mb-3" />
      <p class="font-display text-lg text-white">Tidak ada hadiah yang cocok dengan filter</p>
      <p class="text-sm text-slate-400 mt-1">Coba hapus kata kunci pencarian atau tambah hadiah Natal baru.</p>
    </div>

    <!-- Add / Edit Modal -->
    <div
      v-if="isModalOpen"
      class="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      @click.self="closeModal"
    >
      <div class="glass-panel rounded-3xl max-w-lg w-full p-6 sm:p-7 max-h-[90vh] overflow-y-auto">
        <div class="flex items-center justify-between mb-5">
          <h3 class="font-display text-xl font-bold text-gold-gradient">
            {{ editingId ? 'Edit Hadiah Wishlist' : 'Tambah Hadiah Natal Baru' }}
          </h3>
          <button
            type="button"
            @click="closeModal"
            class="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 cursor-pointer"
          >
            <X class="w-4 h-4" />
          </button>
        </div>

        <form @submit.prevent="saveItem" class="space-y-4">
          <div>
            <label class="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Nama Hadiah *
            </label>
            <input
              v-model.trim="form.name"
              type="text"
              required
              placeholder="Contoh: Jam Tangan Klasik"
              class="w-full px-4 py-2.5 rounded-xl bg-[#050b18]/85 border border-white/15 text-sm text-white focus:outline-none focus:border-[#d4af37]"
            />
          </div>

          <div>
            <label class="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Deskripsi
            </label>
            <textarea
              v-model.trim="form.description"
              rows="3"
              placeholder="Catatan, warna, atau detail toko..."
              class="w-full px-4 py-2.5 rounded-xl bg-[#050b18]/85 border border-white/15 text-sm text-white focus:outline-none focus:border-[#d4af37]"
            ></textarea>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Estimasi Harga (Rp) *
              </label>
              <input
                v-model.number="form.price"
                type="number"
                min="0"
                step="1000"
                required
                class="w-full px-4 py-2.5 rounded-xl bg-[#050b18]/85 border border-white/15 text-sm text-white focus:outline-none focus:border-[#d4af37]"
              />
            </div>

            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Status
              </label>
              <select
                v-model="form.status"
                class="w-full px-4 py-2.5 rounded-xl bg-[#050b18]/85 border border-white/15 text-sm text-white focus:outline-none focus:border-[#d4af37]"
              >
                <option value="pending">Belum Dibeli</option>
                <option value="purchased">Sudah Dibeli</option>
              </select>
            </div>
          </div>

          <div>
            <label class="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Unggah Foto Hadiah
            </label>
            <div class="flex items-center gap-3">
              <label
                class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-medium text-slate-200 cursor-pointer"
              >
                <Upload class="w-4 h-4 text-[#f6e07d]" />
                <span>Pilih Gambar</span>
                <input type="file" accept="image/*" class="hidden" @change="handleImageUpload" />
              </label>
              <button
                v-if="form.image"
                type="button"
                @click="form.image = ''"
                class="text-xs text-rose-400 hover:underline cursor-pointer"
              >
                Hapus gambar
              </button>
            </div>
            <img
              v-if="form.image"
              :src="form.image"
              alt="Pratinjau hadiah"
              class="mt-3 h-32 w-full object-cover rounded-xl border border-white/10"
            />
          </div>

          <div class="pt-3 flex items-center justify-end gap-2.5">
            <button
              type="button"
              @click="closeModal"
              class="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-sm text-slate-200 cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              class="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#f6e07d] text-[#050b18] font-semibold text-sm hover:brightness-105 transition cursor-pointer"
            >
              {{ editingId ? 'Simpan Perubahan' : 'Tambah ke Wishlist' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { Plus, Search, Gift, Pencil, Trash2, CheckCircle2, Upload, X } from 'lucide-vue-next'
import { useChristmasAudio } from '@/composables/useChristmasAudio'

const STORAGE_KEY = 'christmas-wonderland-2026-wishlist'
const { playOrnamentClick, playChristmasBell } = useChristmasAudio()

const defaultItems = [
  {
    id: 'w-1',
    name: 'Syal Musim Dingin Cashmere',
    description: 'Syal hangat berwarna hijau zamrud untuk malam Natal.',
    price: 250000,
    status: 'pending',
    image: 'https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=800&q=80',
    createdAt: 1735000000001
  },
  {
    id: 'w-2',
    name: 'Set Cangkir & Cokelat Panas Natal',
    description: 'Cangkir keramik edisi Natal lengkap dengan cokelat panas Belgia.',
    price: 150000,
    status: 'purchased',
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80',
    createdAt: 1735000000002
  },
  {
    id: 'w-3',
    name: 'Kotak Musik Bola Salju Klasik',
    description: 'Snow globe desa musim dingin yang memutar melodi Silent Night.',
    price: 185000,
    status: 'pending',
    image: 'https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=800&q=80',
    createdAt: 1735000000003
  }
]

const items = ref([])
const searchTerm = ref('')
const statusFilter = ref('all')
const sortBy = ref('newest')

const isModalOpen = ref(false)
const editingId = ref(null)
const form = ref({
  name: '',
  description: '',
  price: 0,
  status: 'pending',
  image: ''
})

onMounted(() => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      items.value = Array.isArray(parsed) ? parsed : [...defaultItems]
    } else {
      items.value = [...defaultItems]
    }
  } catch {
    items.value = [...defaultItems]
  }
})

watch(
  items,
  (val) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(val))
    } catch {
      // Ignore storage quota errors
    }
  },
  { deep: true }
)

const filteredItems = computed(() => {
  const q = searchTerm.value.trim().toLowerCase()
  let list = items.value.filter((item) => {
    const matchesQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      (item.description && item.description.toLowerCase().includes(q))
    const matchesStatus = statusFilter.value === 'all' || item.status === statusFilter.value
    return matchesQuery && matchesStatus
  })

  if (sortBy.value === 'price-asc') {
    list = [...list].sort((a, b) => Number(a.price) - Number(b.price))
  } else if (sortBy.value === 'price-desc') {
    list = [...list].sort((a, b) => Number(b.price) - Number(a.price))
  } else {
    list = [...list].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
  }
  return list
})

const totalEstimatedPrice = computed(() =>
  items.value.reduce((sum, item) => sum + (Number(item.price) || 0), 0)
)

const purchasedCount = computed(() =>
  items.value.filter((item) => item.status === 'purchased').length
)

function formatCurrency(val) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(Number(val) || 0)
}

function openCreateModal() {
  editingId.value = null
  form.value = {
    name: '',
    description: '',
    price: 100000,
    status: 'pending',
    image: ''
  }
  isModalOpen.value = true
}

function openEditModal(item) {
  editingId.value = item.id
  form.value = {
    name: item.name,
    description: item.description,
    price: Number(item.price),
    status: item.status,
    image: item.image || ''
  }
  isModalOpen.value = true
}

function closeModal() {
  isModalOpen.value = false
}

function handleImageUpload(e) {
  const file = e.target.files?.[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = () => {
    form.value.image = String(reader.result || '')
  }
  reader.readAsDataURL(file)
}

function saveItem() {
  if (!form.value.name) return
  if (editingId.value) {
    const idx = items.value.findIndex((i) => i.id === editingId.value)
    if (idx !== -1) {
      items.value[idx] = {
        ...items.value[idx],
        name: form.value.name,
        description: form.value.description,
        price: Number(form.value.price) || 0,
        status: form.value.status,
        image: form.value.image
      }
    }
  } else {
    items.value.unshift({
      id: `w-${Date.now()}`,
      name: form.value.name,
      description: form.value.description,
      price: Number(form.value.price) || 0,
      status: form.value.status,
      image: form.value.image,
      createdAt: Date.now()
    })
  }
  playChristmasBell()
  closeModal()
}

function deleteItem(id) {
  items.value = items.value.filter((i) => i.id !== id)
  playOrnamentClick()
}

function toggleStatus(id) {
  const item = items.value.find((i) => i.id === id)
  if (!item) return
  item.status = item.status === 'purchased' ? 'pending' : 'purchased'
  playOrnamentClick()
}
</script>
