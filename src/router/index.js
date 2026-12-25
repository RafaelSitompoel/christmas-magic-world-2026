import { createRouter, createWebHistory } from 'vue-router'

const HomeView = () => import('@/views/HomeView.vue')
const ChristmasView = () => import('@/views/ChristmasView.vue')
const Tree3DView = () => import('@/views/Tree3DView.vue')
const MusicView = () => import('@/views/MusicView.vue')
const GalleryView = () => import('@/views/GalleryView.vue')
const WishlistView = () => import('@/views/WishlistView.vue')
const NewYearView = () => import('@/views/NewYearView.vue')
const AboutView = () => import('@/views/AboutView.vue')

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: 'Beranda | Christmas Wonderland 2026' }
  },
  {
    path: '/christmas-world',
    name: 'christmas-world',
    component: ChristmasView,
    meta: { title: 'Dunia Natal | Christmas Wonderland 2026' }
  },
  {
    path: '/3d-tree',
    name: '3d-tree',
    component: Tree3DView,
    meta: { title: 'Pohon Natal 3D | Christmas Wonderland 2026' }
  },
  {
    path: '/music',
    name: 'music',
    component: MusicView,
    meta: { title: 'Musik Natal | Christmas Wonderland 2026' }
  },
  {
    path: '/gallery',
    name: 'gallery',
    component: GalleryView,
    meta: { title: 'Galeri | Christmas Wonderland 2026' }
  },
  {
    path: '/wishlist',
    name: 'wishlist',
    component: WishlistView,
    meta: { title: 'Wishlist Saya | Christmas Wonderland 2026' }
  },
  {
    path: '/new-year',
    name: 'new-year',
    component: NewYearView,
    meta: { title: 'Hitung Mundur Tahun Baru 2027 | Christmas Wonderland 2026' }
  },
  {
    path: '/about',
    name: 'about',
    component: AboutView,
    meta: { title: 'Tentang | Christmas Wonderland 2026' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0, behavior: 'smooth' }
  }
})

router.afterEach((to) => {
  if (to.meta?.title) {
    document.title = to.meta.title
  }
})

export default router
