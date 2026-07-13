<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

interface TrailParticle {
  el: HTMLDivElement
  x: number
  y: number
  life: number
  maxLife: number
  size: number
  active: boolean
}

const cursor = ref<HTMLElement>()

let mouseX = 0
let mouseY = 0
let cursorX = 0
let cursorY = 0
let animationId = 0

const PARTICLE_COUNT = 25
const particles: TrailParticle[] = []
let particleIndex = 0
let lastTime = performance.now()

function createParticlePool() {
  const fragment = document.createDocumentFragment()

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const el = document.createElement('div')
    el.className = 'cursor-trail'
    fragment.appendChild(el)

    particles.push({
      el,
      x: 0,
      y: 0,
      life: 0,
      maxLife: 0,
      size: 0,
      active: false,
    })
  }
  document.body.appendChild(fragment)
}

function isDesktop() {
  return (
    window.matchMedia('(hover: hover)').matches &&
    window.matchMedia('(pointer: fine)').matches &&
    navigator.maxTouchPoints === 0
  )
}

function handleMouseMove(e: MouseEvent) {
  mouseX = e.clientX
  mouseY = e.clientY

  if (!cursor.value) return
  const target = e.target as HTMLElement | null
  const isInteractive = !!target?.closest('button, a, input, textarea, select, [role="button"]')
  cursor.value.classList.toggle('is-interactive', isInteractive)
}

function animate(time: number) {
  const delta = (time - lastTime) / 1000
  lastTime = time

  cursorX += (mouseX - cursorX) * 0.25
  cursorY += (mouseY - cursorY) * 0.25

  if (cursor.value) {
    cursor.value.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`
  }

  if (Math.abs(mouseX - cursorX) > 0.5 || Math.abs(mouseY - cursorY) > 0.5) {
    spawnTrail(cursorX, cursorY)
  }

  updateParticles(delta)
  animationId = requestAnimationFrame(animate)
}

function spawnTrail(x: number, y: number) {
  const particle = particles[particleIndex]
  if (!particle) return
  particle.x = x
  particle.y = y
  particle.maxLife = 0.3 + Math.random() * 0.2
  particle.life = particle.maxLife
  particle.size = 6 + Math.random() * 8
  particle.active = true

  const s = particle.el.style
  s.width = `${particle.size}px`
  s.height = `${particle.size}px`
  s.opacity = '0.7'
  s.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(1)`
  s.display = 'block'

  particleIndex = (particleIndex + 1) % PARTICLE_COUNT
}

function updateParticles(delta: number) {
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const particle = particles[i]
    if (!particle) return
    if (!particle.active) continue

    particle.life -= delta

    if (particle.life <= 0) {
      particle.active = false
      particle.el.style.display = 'none'
      continue
    }

    const progress = particle.life / particle.maxLife
    const s = particle.el.style

    s.opacity = (progress * 0.7).toFixed(2)
    s.transform = `translate3d(${particle.x}px, ${particle.y}px, 0) translate(-50%, -50%) scale(${progress.toFixed(2)})`
  }
}

onMounted(() => {
  if (!isDesktop()) return
  document.documentElement.classList.add('custom-cursor')
  window.addEventListener('mousemove', handleMouseMove, { passive: true })
  createParticlePool()
  lastTime = performance.now()
  animationId = requestAnimationFrame(animate)
})

onUnmounted(() => {
  cancelAnimationFrame(animationId)
  window.removeEventListener('mousemove', handleMouseMove)
  document.documentElement.classList.remove('custom-cursor')
  // Fixes memory leak: completely removes DOM elements created outside Vue template tree
  particles.forEach((p) => p.el.remove())
  particles.length = 0
})
</script>
<template>
  <div ref="cursor" class="custom-cursor-dot" />
</template>
<style>
/* .custom-cursor-dot {
  position: fixed;
  left: 0;
  top: 0;
  width: 14px;
  height: 14px;
  border-radius: 9999px;
  pointer-events: none;
  z-index: 999999;
  transform: translate(-50%, -50%);
  background: radial-gradient(
    circle,
    rgba(255, 255, 255, 0.95),
    rgba(255, 215, 0, 0.95) 45%,
    rgba(255, 215, 0, 0.2)
  );
  box-shadow:
    0 0 10px rgba(255, 215, 0, 0.8),
    0 0 30px rgba(255, 215, 0, 0.35);
} */
.cursor-trail {
  position: fixed;
  left: 0;
  top: 0;
  border-radius: 50%;
  pointer-events: none !important;
  background: radial-gradient(
    circle,
    rgba(255, 255, 220, 0.95),
    rgba(255, 216, 77, 0.8) 45%,
    rgba(255, 216, 77, 0) 100%
  );
  filter: blur(1px);
  z-index: 999998;
  display: none;
  will-change: transform, opacity;
}

html.custom-cursor,
html.custom-cursor * {
  cursor: none !important;
}
</style>
