import { ref } from 'vue'
import { TREE_SONGS, TREE_SONG_IDS } from '@/data/treeSongs'

const isMuted = ref(false)
const isTreeSongPlaying = ref(false)
const currentTreeSongId = ref('o-christmas-tree')
let audioCtx = null
let songTimerId = null
let songStepIndex = 0

function getContext() {
  if (typeof window === 'undefined') return null
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    if (AudioContextClass) {
      audioCtx = new AudioContextClass()
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {})
  }
  return audioCtx
}

function playTone({
  freq,
  type = 'sine',
  duration = 1.2,
  gainPeak = 0.18,
  delay = 0,
  attack = 0.01
}) {
  if (isMuted.value) return
  const ctx = getContext()
  if (!ctx) return

  const now = ctx.currentTime + delay
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.type = type
  osc.frequency.setValueAtTime(freq, now)

  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + attack)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

  osc.connect(gain)
  gain.connect(ctx.destination)

  osc.start(now)
  osc.stop(now + duration + 0.05)
}

function createNoiseBuffer(ctx, duration = 0.5) {
  const sampleRate = ctx.sampleRate
  const length = Math.max(1, Math.floor(sampleRate * duration))
  const buffer = ctx.createBuffer(1, length, sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1
  }
  return buffer
}

function playNoiseBurst({
  duration = 0.25,
  gainPeak = 0.3,
  delay = 0,
  filterType = 'bandpass',
  freqStart = 1200,
  freqEnd = 300,
  q = 1.0
}) {
  if (isMuted.value) return
  const ctx = getContext()
  if (!ctx) return

  const now = ctx.currentTime + delay
  const src = ctx.createBufferSource()
  src.buffer = createNoiseBuffer(ctx, duration)

  const filter = ctx.createBiquadFilter()
  filter.type = filterType
  filter.Q.setValueAtTime(q, now)
  filter.frequency.setValueAtTime(freqStart, now)
  if (freqEnd !== freqStart) {
    filter.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration)
  }

  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.004)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

  src.connect(filter)
  filter.connect(gain)
  gain.connect(ctx.destination)

  src.start(now)
  src.stop(now + duration + 0.02)
}

export function useChristmasAudio() {
  function stopTreeSong() {
    isTreeSongPlaying.value = false
    if (songTimerId) {
      clearTimeout(songTimerId)
      songTimerId = null
    }
  }

  function toggleMute() {
    isMuted.value = !isMuted.value
    if (isMuted.value) {
      stopTreeSong()
    } else {
      playOrnamentClick()
    }
  }

  function setMuted(value) {
    isMuted.value = Boolean(value)
    if (isMuted.value) {
      stopTreeSong()
    }
  }

  // Rich metallic Christmas bell with harmonic partials
  function playChristmasBell() {
    if (isMuted.value) return
    const partials = [
      { freq: 880, gain: 0.16, dur: 2.0 },
      { freq: 1760, gain: 0.09, dur: 1.5 },
      { freq: 2637, gain: 0.06, dur: 1.2 },
      { freq: 3520, gain: 0.035, dur: 0.9 }
    ]
    partials.forEach((p) => {
      playTone({ freq: p.freq, type: 'sine', duration: p.dur, gainPeak: p.gain, attack: 0.008 })
    })
  }

  // Sleigh bells jingle burst
  function playSleighBells() {
    if (isMuted.value) return
    const jingleFreqs = [3135.96, 3520, 4186.01, 4698.64, 5274.04]
    for (let burst = 0; burst < 4; burst++) {
      const baseDelay = burst * 0.09
      jingleFreqs.forEach((f, idx) => {
        playTone({
          freq: f + (idx % 2 === 0 ? 15 : -12),
          type: 'triangle',
          duration: 0.22,
          gainPeak: 0.045,
          delay: baseDelay + idx * 0.008,
          attack: 0.004
        })
      })
    }
  }

  // Magical ascending celesta chimes
  function playMagicalChime() {
    if (isMuted.value) return
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51]
    notes.forEach((freq, i) => {
      playTone({
        freq,
        type: 'sine',
        duration: 1.4,
        gainPeak: 0.11,
        delay: i * 0.085,
        attack: 0.01
      })
      playTone({
        freq: freq * 2,
        type: 'triangle',
        duration: 0.8,
        gainPeak: 0.035,
        delay: i * 0.085,
        attack: 0.005
      })
    })
  }

  // Warm Christmas piano motif (Jingle Bells opening phrase)
  function playPianoChristmas() {
    if (isMuted.value) return
    const melody = [
      { freq: 659.25, delay: 0, dur: 0.35 },
      { freq: 659.25, delay: 0.25, dur: 0.35 },
      { freq: 659.25, delay: 0.5, dur: 0.65 },
      { freq: 659.25, delay: 1.0, dur: 0.35 },
      { freq: 659.25, delay: 1.25, dur: 0.35 },
      { freq: 659.25, delay: 1.5, dur: 0.65 },
      { freq: 659.25, delay: 2.0, dur: 0.35 },
      { freq: 783.99, delay: 2.25, dur: 0.35 },
      { freq: 523.25, delay: 2.5, dur: 0.45 },
      { freq: 587.33, delay: 2.8, dur: 0.3 },
      { freq: 659.25, delay: 3.05, dur: 1.1 }
    ]
    // Warm C major left-hand accompaniment
    const bass = [261.63, 329.63, 392.0]
    bass.forEach((b) => {
      playTone({ freq: b, type: 'triangle', duration: 2.2, gainPeak: 0.05, delay: 0, attack: 0.03 })
      playTone({ freq: b, type: 'triangle', duration: 2.2, gainPeak: 0.05, delay: 2.0, attack: 0.03 })
    })
    melody.forEach((n) => {
      playTone({ freq: n.freq, type: 'triangle', duration: n.dur + 0.3, gainPeak: 0.12, delay: n.delay, attack: 0.012 })
      playTone({ freq: n.freq * 2, type: 'sine', duration: n.dur, gainPeak: 0.03, delay: n.delay, attack: 0.01 })
    })
  }

  // Delicate glass ornament tap
  function playOrnamentClick() {
    if (isMuted.value) return
    playTone({ freq: 1396.91, type: 'sine', duration: 0.55, gainPeak: 0.12, attack: 0.004 })
    playTone({ freq: 2793.83, type: 'sine', duration: 0.35, gainPeak: 0.05, attack: 0.003 })
  }

  // Soft pine tree interaction sparkle
  function playTreeTouch() {
    if (isMuted.value) return
    const freqs = [587.33, 880, 1174.66]
    freqs.forEach((f, idx) => {
      playTone({
        freq: f,
        type: 'sine',
        duration: 0.7,
        gainPeak: 0.08,
        delay: idx * 0.05,
        attack: 0.01
      })
    })
  }

  // Selectable Christmas Tree songs (32 songs from src/data/treeSongs.js)
  const treeSongs = TREE_SONGS

  function scheduleNextSongNote() {
    if (!isTreeSongPlaying.value || isMuted.value) return
    const song = treeSongs[currentTreeSongId.value] || treeSongs['o-christmas-tree']
    const step = song.notes[songStepIndex % song.notes.length]
    const durSec = step.d / 1000

    playTone({ freq: step.n, type: 'triangle', duration: durSec + 0.35, gainPeak: 0.11, attack: 0.012 })
    playTone({ freq: step.n * 2, type: 'sine', duration: durSec + 0.2, gainPeak: 0.03, attack: 0.01 })
    if (step.b > 0) {
      playTone({ freq: step.b, type: 'sine', duration: durSec * 1.8 + 0.4, gainPeak: 0.06, attack: 0.02 })
    }

    songStepIndex = (songStepIndex + 1) % song.notes.length
    songTimerId = setTimeout(scheduleNextSongNote, step.d)
  }

  function startTreeSong() {
    if (isMuted.value) setMuted(false)
    if (isTreeSongPlaying.value) return
    songStepIndex = 0
    isTreeSongPlaying.value = true
    scheduleNextSongNote()
  }

  function changeTreeSong(songId) {
    if (treeSongs[songId]) {
      currentTreeSongId.value = songId
      songStepIndex = 0
      if (isTreeSongPlaying.value) {
        if (songTimerId) clearTimeout(songTimerId)
        scheduleNextSongNote()
      }
    }
  }

  function nextTreeSong() {
    const idx = TREE_SONG_IDS.indexOf(currentTreeSongId.value)
    const nextId = TREE_SONG_IDS[(idx + 1) % TREE_SONG_IDS.length]
    changeTreeSong(nextId)
    return nextId
  }

  function prevTreeSong() {
    const idx = TREE_SONG_IDS.indexOf(currentTreeSongId.value)
    const prevId = TREE_SONG_IDS[(idx - 1 + TREE_SONG_IDS.length) % TREE_SONG_IDS.length]
    changeTreeSong(prevId)
    return prevId
  }

  function toggleTreeSong() {
    if (isTreeSongPlaying.value) {
      stopTreeSong()
    } else {
      startTreeSong()
    }
  }

  // Single sharp firecracker snap (mercun/petasan)
  function playFirecrackerSnap(delay = 0, intensity = 1) {
    if (isMuted.value) return
    playNoiseBurst({
      duration: 0.09 + Math.random() * 0.05,
      gainPeak: Math.min(0.45, 0.26 * intensity),
      delay,
      filterType: 'highpass',
      freqStart: 900 + Math.random() * 1400,
      freqEnd: 400
    })
    playNoiseBurst({
      duration: 0.14,
      gainPeak: Math.min(0.4, 0.22 * intensity),
      delay,
      filterType: 'lowpass',
      freqStart: 650,
      freqEnd: 120
    })
  }

  // Deep firework boom with rising whistle and sparkling crackle
  function playFireworkBoom() {
    if (isMuted.value) return
    const ctx = getContext()
    if (!ctx) return

    // Deep sub-bass thump
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(160, now)
    osc.frequency.exponentialRampToValueAtTime(36, now + 0.42)
    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(0.38, now + 0.008)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.6)

    // Wide explosive burst
    playNoiseBurst({
      duration: 0.65,
      gainPeak: 0.34,
      delay: 0,
      filterType: 'lowpass',
      freqStart: 2400,
      freqEnd: 180
    })

    // Sparkling crackle tail
    for (let i = 0; i < 6; i++) {
      const d = 0.08 + i * 0.055 + Math.random() * 0.04
      playNoiseBurst({
        duration: 0.06,
        gainPeak: 0.11 - i * 0.012,
        delay: d,
        filterType: 'bandpass',
        freqStart: 2600 + Math.random() * 1800,
        freqEnd: 1200,
        q: 1.6
      })
    }
  }

  // Rapid firecracker string (mercun rentet / petasan Tahun Baru)
  function playFirecrackerString() {
    if (isMuted.value) return
    let t = 0
    const count = 12
    for (let i = 0; i < count; i++) {
      playFirecrackerSnap(t, 0.75 + Math.random() * 0.4)
      t += 0.055 + Math.random() * 0.085
    }
    // Final big boom
    setTimeout(() => {
      playFireworkBoom()
    }, Math.round(t * 1000))
  }

  return {
    isMuted,
    isTreeSongPlaying,
    currentTreeSongId,
    treeSongs,
    treeSongIds: TREE_SONG_IDS,
    toggleMute,
    setMuted,
    playChristmasBell,
    playSleighBells,
    playMagicalChime,
    playPianoChristmas,
    playOrnamentClick,
    playTreeTouch,
    playFirecrackerSnap,
    playFireworkBoom,
    playFirecrackerString,
    startTreeSong,
    stopTreeSong,
    changeTreeSong,
    nextTreeSong,
    prevTreeSong,
    toggleTreeSong
  }
}
