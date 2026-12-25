<template>
  <div class="relative w-full">
    <!-- Interactive 3D Canvas Container -->
    <div
      ref="containerRef"
      class="relative w-full h-[460px] sm:h-[540px] lg:h-[600px] rounded-3xl overflow-hidden glass-panel cursor-grab active:cursor-grabbing touch-none select-none"
    >
      <!-- Subtle Aurora Backdrop -->
      <div
        class="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_20%,rgba(212,175,55,0.14),transparent_55%),radial-gradient(circle_at_20%_80%,rgba(15,61,46,0.28),transparent_50%)]"
      ></div>

      <!-- Interaction Hint Badge -->
      <div
        class="absolute top-4 left-4 z-10 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#050b18]/75 border border-[#d4af37]/30 backdrop-blur-md text-xs text-slate-200 pointer-events-none"
      >
        <Sparkles class="w-3.5 h-3.5 text-[#f6e07d]" />
        <span>Seret untuk memutar • Ketuk bintang, ornamen, atau cabang</span>
      </div>

      <!-- Feedback Toast on 3D Click -->
      <Transition
        enter-active-class="transition duration-300 ease-out"
        enter-from-class="opacity-0 translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 translate-y-2"
      >
        <div
          v-if="interactionFeedback"
          class="absolute top-4 right-4 z-10 px-4 py-2 rounded-full bg-[#0f3d2e]/90 border border-[#f6e07d]/45 text-xs font-medium text-[#fef3c7] shadow-lg pointer-events-none"
        >
          {{ interactionFeedback }}
        </div>
      </Transition>

      <!-- Light Status Pill -->
      <div
        class="absolute bottom-4 left-4 z-10 px-3.5 py-1.5 rounded-full bg-[#050b18]/80 border border-white/10 text-xs text-slate-300 flex items-center gap-2 pointer-events-none"
      >
        <span
          class="w-2.5 h-2.5 rounded-full"
          :class="lightsOn ? 'bg-[#f6e07d] shadow-[0_0_10px_#f6e07d]' : 'bg-slate-600'"
        ></span>
        <span>
          Lampu: <strong class="text-white">{{ lightsOn ? 'NYALA' : 'MATI' }}</strong>
          <template v-if="lightsOn"> • Mode: <strong class="text-[#f6e07d]">{{ currentModeLabel }}</strong></template>
        </span>
      </div>
    </div>

    <!-- Controls Bar -->
    <div
      v-if="showControls"
      class="mt-5 glass-panel rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3"
    >
      <div class="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          @click="turnLightsOn"
          class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer"
          :class="
            lightsOn
              ? 'bg-gradient-to-r from-[#d4af37] to-[#f6e07d] text-[#050b18] shadow-[0_0_20px_rgba(212,175,55,0.4)]'
              : 'bg-white/10 text-white hover:bg-white/20'
          "
        >
          <Lightbulb class="w-4 h-4" />
          Nyalakan Lampu
        </button>

        <button
          type="button"
          @click="turnLightsOff"
          class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer"
          :class="
            !lightsOn
              ? 'bg-[#b91c1c] text-white shadow-[0_0_18px_rgba(185,28,28,0.45)]'
              : 'bg-white/10 text-slate-200 hover:bg-white/20'
          "
        >
          <PowerOff class="w-4 h-4" />
          Matikan Lampu
        </button>

        <button
          type="button"
          @click="cycleLightMode"
          class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#0f3d2e] hover:bg-[#165b44] border border-[#d4af37]/35 text-[#fef3c7] transition-all cursor-pointer"
        >
          <Wand2 class="w-4 h-4 text-[#f6e07d]" />
          Ubah Mode Lampu ({{ currentModeLabel }})
        </button>

        <button
          type="button"
          @click="handleToggleTreeSong"
          class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer"
          :class="
            isTreeSongPlaying
              ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-[0_0_18px_rgba(16,185,129,0.4)]'
              : 'bg-white/10 hover:bg-white/20 text-[#f6e07d] border border-[#d4af37]/30'
          "
        >
          <Music class="w-4 h-4" />
          {{ isTreeSongPlaying ? 'Hentikan Lagu' : 'Putar Lagu Pohon' }}
        </button>

        <div class="flex items-center gap-1.5">
          <button
            type="button"
            @click="handlePrevTreeSong"
            aria-label="Lagu pohon Natal sebelumnya"
            title="Lagu Sebelumnya"
            class="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-[#f6e07d] transition-colors cursor-pointer"
          >
            <SkipBack class="w-4 h-4" />
          </button>

          <select
            :value="currentTreeSongId"
            @change="handleSelectTreeSong($event.target.value)"
            aria-label="Pilih lagu pohon Natal (32 lagu)"
            class="px-3.5 py-2.5 rounded-xl bg-[#050b18]/90 border border-[#d4af37]/30 text-xs sm:text-sm text-[#f6e07d] focus:outline-none focus:border-[#f6e07d] cursor-pointer max-w-[230px] sm:max-w-[280px]"
          >
            <option v-for="(song, id) in treeSongs" :key="id" :value="id">
              🎵 {{ song.title }}
            </option>
          </select>

          <button
            type="button"
            @click="handleNextTreeSong"
            aria-label="Lagu pohon Natal berikutnya"
            title="Lagu Berikutnya"
            class="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-[#f6e07d] transition-colors cursor-pointer"
          >
            <SkipForward class="w-4 h-4" />
          </button>
        </div>
      </div>

      <div class="flex items-center gap-2">
        <button
          type="button"
          @click="autoRotate = !autoRotate"
          class="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium border border-white/15 bg-white/5 hover:bg-white/10 text-slate-200 transition-colors cursor-pointer"
        >
          <RotateCw class="w-3.5 h-3.5" :class="{ 'animate-spin': autoRotate && !prefersReducedMotion }" />
          {{ autoRotate ? 'Putar Otomatis: Nyala' : 'Putar Otomatis: Mati' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import * as THREE from 'three'
import { Sparkles, Lightbulb, PowerOff, Wand2, RotateCw, Music, SkipBack, SkipForward } from 'lucide-vue-next'
import { useChristmasAudio } from '@/composables/useChristmasAudio'
import { useMotionPreference } from '@/composables/useMotionPreference'

const props = defineProps({
  showControls: { type: Boolean, default: true }
})

const { prefersReducedMotion, isMobile } = useMotionPreference()
const {
  isTreeSongPlaying,
  currentTreeSongId,
  treeSongs,
  playChristmasBell,
  playMagicalChime,
  playOrnamentClick,
  playTreeTouch,
  startTreeSong,
  stopTreeSong,
  changeTreeSong,
  nextTreeSong,
  prevTreeSong,
  toggleTreeSong,
  setMuted
} = useChristmasAudio()

function handlePrevTreeSong() {
  const id = prevTreeSong()
  if (!isTreeSongPlaying.value) {
    startTreeSong()
  }
  showFeedback(`🎵 ${treeSongs[id]?.title || 'Lagu Pohon Natal'}`)
}

function handleNextTreeSong() {
  const id = nextTreeSong()
  if (!isTreeSongPlaying.value) {
    startTreeSong()
  }
  showFeedback(`🎵 ${treeSongs[id]?.title || 'Lagu Pohon Natal'}`)
}

function handleSelectTreeSong(songId) {
  changeTreeSong(songId)
  if (!isTreeSongPlaying.value) {
    startTreeSong()
  }
  showFeedback(`🎵 ${treeSongs[songId]?.title || 'Lagu Pohon Natal'}`)
}

function handleToggleTreeSong() {
  toggleTreeSong()
  showFeedback(
    isTreeSongPlaying.value
      ? `🎵 Memutar: ${treeSongs[currentTreeSongId.value]?.title}`
      : '🔇 Lagu pohon Natal dijeda'
  )
}

const containerRef = ref(null)
const lightsOn = ref(true)
const autoRotate = ref(true)
const interactionFeedback = ref('')

const lightModes = [
  { id: 'twinkle', label: 'Berkelip Lembut' },
  { id: 'sequential', label: 'Berurutan' },
  { id: 'random', label: 'Acak' },
  { id: 'warm', label: 'Emas Hangat' },
  { id: 'festive', label: 'Ceria Natal' }
]
const modeIndex = ref(0)
const currentMode = computed(() => lightModes[modeIndex.value].id)
const currentModeLabel = computed(() => lightModes[modeIndex.value].label)

let feedbackTimeout = null
function showFeedback(msg) {
  interactionFeedback.value = msg
  if (feedbackTimeout) clearTimeout(feedbackTimeout)
  feedbackTimeout = setTimeout(() => {
    interactionFeedback.value = ''
  }, 2400)
}

// Three.js references
let scene, camera, renderer, treeGroup, starMesh, starLight, treeLight
let bulbs = []
let ornamentMeshes = []
let branchMeshes = []
let snowPoints = null
let snowPositions = null
let animFrameId = null
let clock = null

// Pointer interaction state
let isDragging = false
let pointerDownPos = { x: 0, y: 0 }
let previousPointer = { x: 0, y: 0 }
let targetRotationY = 0
let targetRotationX = 0
let lightMasterIntensity = 1
let starPulse = 0

const raycaster = new THREE.Raycaster()
const pointerNDC = new THREE.Vector2()

function turnLightsOn() {
  lightsOn.value = true
  playMagicalChime()
  showFeedback('Lampu Natal menyala!')
}

function turnLightsOff() {
  lightsOn.value = false
  playOrnamentClick()
  showFeedback('Lampu Natal dimatikan')
}

function cycleLightMode() {
  modeIndex.value = (modeIndex.value + 1) % lightModes.length
  if (!lightsOn.value) lightsOn.value = true
  playSleighOrBell()
  showFeedback(`Mode lampu: ${currentModeLabel.value}`)
}

function playSleighOrBell() {
  playChristmasBell()
}

function buildScene() {
  const container = containerRef.value
  if (!container) return

  const width = container.clientWidth || 640
  const height = container.clientHeight || 520

  scene = new THREE.Scene()
  scene.fog = new THREE.FogExp2(0x061022, 0.045)

  camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100)
  camera.position.set(0, 2.3, 8.6)
  camera.lookAt(0, 1.8, 0)

  renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  })
  renderer.setSize(width, height)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.15
  container.appendChild(renderer.domElement)

  // Lighting
  const ambientLight = new THREE.AmbientLight(0x93c5fd, 0.55)
  scene.add(ambientLight)

  const moonLight = new THREE.DirectionalLight(0xe0f2fe, 1.15)
  moonLight.position.set(5, 9, 6)
  moonLight.castShadow = true
  scene.add(moonLight)

  const rimLight = new THREE.DirectionalLight(0x16a34a, 0.45)
  rimLight.position.set(-6, 4, -5)
  scene.add(rimLight)

  treeLight = new THREE.PointLight(0xffd27d, 2.2, 12)
  treeLight.position.set(0, 2.4, 1.2)
  scene.add(treeLight)

  // Tree Group
  treeGroup = new THREE.Group()
  scene.add(treeGroup)

  // Snowy Ground Base
  const snowBaseGeo = new THREE.CylinderGeometry(2.6, 2.9, 0.32, 48)
  const snowBaseMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.85,
    metalness: 0.05
  })
  const snowBase = new THREE.Mesh(snowBaseGeo, snowBaseMat)
  snowBase.position.y = -0.35
  snowBase.receiveShadow = true
  treeGroup.add(snowBase)

  // Tree Trunk
  const trunkGeo = new THREE.CylinderGeometry(0.24, 0.36, 1.15, 16)
  const trunkMat = new THREE.MeshStandardMaterial({
    color: 0x4a2c16,
    roughness: 0.9
  })
  const trunk = new THREE.Mesh(trunkGeo, trunkMat)
  trunk.position.y = 0.25
  trunk.castShadow = true
  treeGroup.add(trunk)

  // Layered Pine Branches (7 rich tiers + small sub-cones for realistic silhouette)
  const tierCount = 7
  const branchColors = [0x0b3b24, 0x0f4c2f, 0x125736, 0x0d4429]

  for (let i = 0; i < tierCount; i++) {
    const progress = i / (tierCount - 1)
    const radius = 2.05 - progress * 1.48
    const tierHeight = 1.28 - progress * 0.42
    const yPos = 0.95 + i * 0.56

    const coneGeo = new THREE.ConeGeometry(radius, tierHeight, 14, 1)
    const coneMat = new THREE.MeshStandardMaterial({
      color: branchColors[i % branchColors.length],
      roughness: 0.78,
      metalness: 0.08,
      flatShading: true
    })

    const cone = new THREE.Mesh(coneGeo, coneMat)
    cone.position.y = yPos
    cone.rotation.y = i * 0.45
    cone.castShadow = true
    cone.receiveShadow = true
    cone.userData = { type: 'branch' }
    treeGroup.add(cone)
    branchMeshes.push(cone)

    // Snow frost rim on outer edge of lower tiers
    if (i < 5) {
      const frostGeo = new THREE.TorusGeometry(radius * 0.86, 0.035, 6, 18)
      const frostMat = new THREE.MeshStandardMaterial({
        color: 0xf1f5f9,
        roughness: 0.9
      })
      const frost = new THREE.Mesh(frostGeo, frostMat)
      frost.rotation.x = Math.PI / 2
      frost.position.y = yPos - tierHeight * 0.44
      treeGroup.add(frost)
    }
  }

  // Gift Boxes under the tree
  const giftSpecs = [
    { x: -1.0, z: 0.9, w: 0.55, h: 0.42, d: 0.55, color: 0xb91c1c, ribbon: 0xf6e07d },
    { x: 1.05, z: 0.8, w: 0.48, h: 0.5, d: 0.48, color: 0x0f3d2e, ribbon: 0xfef3c7 },
    { x: 0.15, z: 1.25, w: 0.42, h: 0.34, d: 0.42, color: 0xd4af37, ribbon: 0xb91c1c },
    { x: -0.55, z: -1.05, w: 0.52, h: 0.38, d: 0.52, color: 0x1e3a8a, ribbon: 0xf6e07d }
  ]

  giftSpecs.forEach((g) => {
    const boxGeo = new THREE.BoxGeometry(g.w, g.h, g.d)
    const boxMat = new THREE.MeshStandardMaterial({ color: g.color, roughness: 0.45, metalness: 0.2 })
    const box = new THREE.Mesh(boxGeo, boxMat)
    box.position.set(g.x, -0.18 + g.h / 2, g.z)
    box.rotation.y = g.x * 0.6
    box.castShadow = true
    box.userData = { type: 'ornament' }
    treeGroup.add(box)
    ornamentMeshes.push(box)

    const ribbonGeo = new THREE.BoxGeometry(g.w + 0.03, g.h + 0.03, 0.07)
    const ribbonMat = new THREE.MeshStandardMaterial({ color: g.ribbon, metalness: 0.6, roughness: 0.25 })
    const ribbon = new THREE.Mesh(ribbonGeo, ribbonMat)
    box.add(ribbon)
  })

  // Ornaments (Baubles) spiraled around the tree
  const ornamentColors = [0xdc2626, 0xf59e0b, 0xfef08a, 0x10b981, 0xe2e8f0]
  const ornamentGeo = new THREE.SphereGeometry(0.11, 18, 18)

  for (let i = 0; i < 34; i++) {
    const t = i / 34
    const y = 0.72 + t * 3.55
    const maxR = (1 - t) * 1.78 + 0.22
    const angle = i * 2.35

    const color = ornamentColors[i % ornamentColors.length]
    const mat = new THREE.MeshStandardMaterial({
      color,
      metalness: 0.85,
      roughness: 0.16,
      emissive: color,
      emissiveIntensity: 0.12
    })
    const orb = new THREE.Mesh(ornamentGeo, mat)
    orb.position.set(Math.cos(angle) * maxR, y, Math.sin(angle) * maxR)
    orb.userData = { type: 'ornament', baseScale: 1, bounce: 0 }
    treeGroup.add(orb)
    ornamentMeshes.push(orb)
  }

  // Christmas Lights Bulbs spiraled along the tree
  const lightPalette = [
    new THREE.Color(0xfff3c4), // Warm white
    new THREE.Color(0xffd700), // Gold
    new THREE.Color(0xff3333), // Christmas red
    new THREE.Color(0x22c55e)  // Green
  ]
  const bulbGeo = new THREE.SphereGeometry(0.055, 12, 12)
  const totalBulbs = 72

  for (let i = 0; i < totalBulbs; i++) {
    const t = i / totalBulbs
    const y = 0.62 + t * 3.85
    const radius = (1 - t) * 1.88 + 0.16
    const angle = t * Math.PI * 12

    const baseColor = lightPalette[i % lightPalette.length]
    const bulbMat = new THREE.MeshStandardMaterial({
      color: baseColor,
      emissive: baseColor,
      emissiveIntensity: 1.6,
      roughness: 0.2
    })
    const bulbMesh = new THREE.Mesh(bulbGeo, bulbMat)
    bulbMesh.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius)
    treeGroup.add(bulbMesh)

    bulbs.push({
      mesh: bulbMesh,
      material: bulbMat,
      baseColor,
      index: i,
      randomOffset: Math.random() * Math.PI * 2
    })
  }

  // Glowing 3D Star at the Peak
  const starShape = new THREE.Shape()
  const outerR = 0.38
  const innerR = 0.16
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR
    const a = (i * Math.PI) / 5 - Math.PI / 2
    const x = Math.cos(a) * r
    const y = Math.sin(a) * r
    if (i === 0) starShape.moveTo(x, y)
    else starShape.lineTo(x, y)
  }
  starShape.closePath()

  const starGeo = new THREE.ExtrudeGeometry(starShape, {
    depth: 0.1,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.025,
    bevelSegments: 2
  })
  starGeo.center()

  const starMat = new THREE.MeshStandardMaterial({
    color: 0xfde047,
    emissive: 0xfacc15,
    emissiveIntensity: 1.5,
    metalness: 0.7,
    roughness: 0.15
  })
  starMesh = new THREE.Mesh(starGeo, starMat)
  starMesh.position.set(0, 4.78, 0)
  starMesh.userData = { type: 'star' }
  treeGroup.add(starMesh)

  starLight = new THREE.PointLight(0xfde047, 2.8, 8)
  starLight.position.set(0, 4.85, 0.2)
  treeGroup.add(starLight)

  // 3D Snow Particles around the tree
  const snowCount = prefersReducedMotion.value ? 80 : isMobile.value ? 180 : 380
  const snowGeo = new THREE.BufferGeometry()
  snowPositions = new Float32Array(snowCount * 3)

  for (let i = 0; i < snowCount; i++) {
    snowPositions[i * 3] = (Math.random() - 0.5) * 14
    snowPositions[i * 3 + 1] = Math.random() * 8 - 0.5
    snowPositions[i * 3 + 2] = (Math.random() - 0.5) * 14
  }

  snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPositions, 3))
  const snowMat = new THREE.PointsMaterial({
    color: 0xf8fafc,
    size: 0.075,
    transparent: true,
    opacity: 0.8
  })
  snowPoints = new THREE.Points(snowGeo, snowMat)
  scene.add(snowPoints)

  clock = new THREE.Clock()
  animate()
}

function updateLights(elapsed) {
  const targetMaster = lightsOn.value ? 1 : 0
  lightMasterIntensity += (targetMaster - lightMasterIntensity) * 0.1

  treeLight.intensity = 2.1 * lightMasterIntensity
  starLight.intensity = 1.6 + 1.4 * lightMasterIntensity + starPulse * 2.5

  const mode = currentMode.value
  const warmColor = new THREE.Color(0xfff3c4)
  const goldColor = new THREE.Color(0xffd700)

  for (let i = 0; i < bulbs.length; i++) {
    const b = bulbs[i]
    let intensity = 1

    if (mode === 'twinkle') {
      intensity = 0.45 + 0.85 * (0.5 + 0.5 * Math.sin(elapsed * 3.4 + b.randomOffset))
      b.material.emissive.copy(b.baseColor)
    } else if (mode === 'sequential') {
      const wave = Math.sin(elapsed * 5 - i * 0.45)
      intensity = wave > 0 ? 1.8 : 0.2
      b.material.emissive.copy(b.baseColor)
    } else if (mode === 'random') {
      const blink = Math.sin(elapsed * 7.5 + b.index * 13.7)
      intensity = blink > 0.15 ? 1.75 : 0.15
      b.material.emissive.copy(b.baseColor)
    } else if (mode === 'warm') {
      const c = i % 2 === 0 ? warmColor : goldColor
      b.material.emissive.copy(c)
      intensity = 1.15 + 0.25 * Math.sin(elapsed * 1.8 + b.randomOffset)
    } else {
      // festive
      b.material.emissive.copy(b.baseColor)
      intensity = 1.35 + 0.35 * Math.sin(elapsed * 2.2 + i * 0.3)
    }

    b.material.emissiveIntensity = intensity * lightMasterIntensity * 1.45
  }
}

function animate() {
  animFrameId = requestAnimationFrame(animate)
  const elapsed = clock.getElapsedTime()

  // Smooth rotation
  if (autoRotate.value && !isDragging && !prefersReducedMotion.value) {
    targetRotationY += 0.0045
  }
  treeGroup.rotation.y += (targetRotationY - treeGroup.rotation.y) * 0.08
  treeGroup.rotation.x += (targetRotationX - treeGroup.rotation.x) * 0.08

  // Star spin & pulse
  if (starMesh) {
    starMesh.rotation.y = elapsed * 0.8
    starPulse *= 0.92
    const s = 1 + starPulse * 0.35
    starMesh.scale.set(s, s, s)
  }

  // Ornament click bounce
  for (let i = 0; i < ornamentMeshes.length; i++) {
    const o = ornamentMeshes[i]
    if (o.userData.bounce > 0.001) {
      o.userData.bounce *= 0.9
      const sc = 1 + o.userData.bounce * 0.35
      o.scale.set(sc, sc, sc)
    }
  }

  // Update Christmas Lights
  updateLights(elapsed)

  // Update 3D Snow
  if (snowPoints && snowPositions && !prefersReducedMotion.value) {
    for (let i = 0; i < snowPositions.length; i += 3) {
      snowPositions[i + 1] -= 0.018
      snowPositions[i] += Math.sin(elapsed + i) * 0.0025
      if (snowPositions[i + 1] < -0.5) {
        snowPositions[i + 1] = 7.5
      }
    }
    snowPoints.geometry.attributes.position.needsUpdate = true
  }

  renderer.render(scene, camera)
}

function handlePointerDown(e) {
  isDragging = true
  const clientX = e.touches ? e.touches[0].clientX : e.clientX
  const clientY = e.touches ? e.touches[0].clientY : e.clientY
  pointerDownPos = { x: clientX, y: clientY }
  previousPointer = { x: clientX, y: clientY }
}

function handlePointerMove(e) {
  if (!isDragging) return
  const clientX = e.touches ? e.touches[0].clientX : e.clientX
  const clientY = e.touches ? e.touches[0].clientY : e.clientY
  const dx = clientX - previousPointer.x
  const dy = clientY - previousPointer.y

  targetRotationY += dx * 0.01
  targetRotationX = Math.max(-0.25, Math.min(0.32, targetRotationX + dy * 0.004))

  previousPointer = { x: clientX, y: clientY }
}

function handlePointerUp(e) {
  if (!isDragging) return
  isDragging = false

  const clientX = e.changedTouches ? e.changedTouches[0].clientX : e.clientX
  const clientY = e.changedTouches ? e.changedTouches[0].clientY : e.clientY
  const dist = Math.hypot(clientX - pointerDownPos.x, clientY - pointerDownPos.y)

  // Treat short tap/click as 3D raycast interaction
  if (dist < 8 && containerRef.value && renderer) {
    const rect = renderer.domElement.getBoundingClientRect()
    pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1
    pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1

    raycaster.setFromCamera(pointerNDC, camera)
    const interactables = [starMesh, ...ornamentMeshes, ...branchMeshes]
    const hits = raycaster.intersectObjects(interactables, false)

    if (hits.length > 0) {
      const hitObj = hits[0].object
      const type = hitObj.userData?.type

      if (type === 'star') {
        setMuted(false)
        starPulse = 1
        playMagicalChime()
        startTreeSong()
        showFeedback('✨ Bintang aktif! Memutar lagu Natal 🎵')
      } else if (type === 'ornament') {
        hitObj.userData.bounce = 1
        playOrnamentClick()
        playChristmasBell()
        showFeedback('🔔 Ornamen berdenting!')
      } else if (type === 'branch') {
        playTreeTouch()
        if (!isTreeSongPlaying.value) {
          startTreeSong()
          showFeedback('🎄 Memutar lagu Pohon Natal! 🎵')
        } else {
          showFeedback('🎄 Kilau pohon cemara!')
        }
      }
    }
  }
}

function handleResize() {
  if (!containerRef.value || !renderer || !camera) return
  const width = containerRef.value.clientWidth
  const height = containerRef.value.clientHeight
  if (!width || !height) return
  camera.aspect = width / height
  camera.updateProjectionMatrix()
  renderer.setSize(width, height)
}

onMounted(() => {
  buildScene()
  const el = containerRef.value
  if (el) {
    el.addEventListener('mousedown', handlePointerDown)
    window.addEventListener('mousemove', handlePointerMove)
    window.addEventListener('mouseup', handlePointerUp)

    el.addEventListener('touchstart', handlePointerDown, { passive: true })
    el.addEventListener('touchmove', handlePointerMove, { passive: true })
    el.addEventListener('touchend', handlePointerUp, { passive: true })
  }
  window.addEventListener('resize', handleResize, { passive: true })
})

onUnmounted(() => {
  stopTreeSong()
  if (animFrameId) cancelAnimationFrame(animFrameId)
  if (feedbackTimeout) clearTimeout(feedbackTimeout)

  const el = containerRef.value
  if (el) {
    el.removeEventListener('mousedown', handlePointerDown)
    el.removeEventListener('touchstart', handlePointerDown)
    el.removeEventListener('touchmove', handlePointerMove)
    el.removeEventListener('touchend', handlePointerUp)
  }
  window.removeEventListener('mousemove', handlePointerMove)
  window.removeEventListener('mouseup', handlePointerUp)
  window.removeEventListener('resize', handleResize)

  if (scene) {
    scene.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose()
      if (obj.material) {
        if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose())
        else obj.material.dispose()
      }
    })
  }
  if (renderer) {
    renderer.dispose()
    if (renderer.domElement && renderer.domElement.parentNode) {
      renderer.domElement.parentNode.removeChild(renderer.domElement)
    }
  }
})
</script>
