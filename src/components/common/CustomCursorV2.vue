<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const cursor = ref<HTMLElement>()
const ring = ref<HTMLElement>()

let x = 0
let y = 0

let ringX = 0
let ringY = 0

let animationId = 0

let interactive = false

const particles: HTMLDivElement[] = []

function isDesktop() {
  return (
    !('ontouchstart' in window) &&
    navigator.maxTouchPoints === 0 &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

function updateCursor(e: MouseEvent) {
  x = e.clientX
  y = e.clientY

  cursor.value!.style.transform = `translate(${x}px, ${y}px)`

  spawnTrail(x, y)

  const target = e.target as HTMLElement | null

  if (!target) return

  interactive = !!target.closest(
    'button,a,input,textarea,select,[role="button"]',
  )
}

function animate() {
  ringX += (x - ringX) * 0.18
  ringY += (y - ringY) * 0.18

  if (ring.value) {
    ring.value.style.transform = `translate(${ringX}px, ${ringY}px)`

    if (interactive) {
      ring.value.classList.add('interactive')
    } else {
      ring.value.classList.remove('interactive')
    }
  }

  animationId = requestAnimationFrame(animate)
}

function spawnTrail(x: number, y: number) {
  const particle = document.createElement('div')

  particle.className = 'cursor-trail'

  particle.style.left = `${x}px`
  particle.style.top = `${y}px`

  document.body.appendChild(particle)

  particles.push(particle)

  setTimeout(() => {
    particle.remove()

    const index = particles.indexOf(particle)

    if (index >= 0) {
      particles.splice(index, 1)
    }
  }, 700)
}

onMounted(() => {
  // if (!isDesktop()) return
    console.log('cursor mounted')
  document.documentElement.classList.add('custom-cursor')
  window.addEventListener('mousemove', updateCursor)
  animate()
})

onUnmounted(() => {
  cancelAnimationFrame(animationId)

  window.removeEventListener('mousemove', updateCursor)

  document.documentElement.classList.remove('custom-cursor')

  particles.forEach((p) => p.remove())
})
</script>

<template>
  <Teleport to="body">

    <div
      ref="ring"
      class="cursor-ring"
    />

    <div
      ref="cursor"
      class="cursor-core"
    />

  </Teleport>
</template>

<style scoped>
.cursor-core,
.cursor-ring{
  position:fixed;

  left:0;
  top:0;

  pointer-events:none;

  z-index:999999;

  translate:-50% -50%;
}

.cursor-core{

  width:8px;
  height:8px;

  border-radius:999px;

  background:#ffd84d;

  box-shadow:
    0 0 12px #ffd84d,
    0 0 26px #ffd84d;

}

.cursor-ring{

  width:34px;
  height:34px;

  border-radius:999px;

  border:2px solid #ffd84d;

  transition:
    width .18s,
    height .18s,
    border-color .2s,
    box-shadow .2s;

  box-shadow:
    0 0 12px #ffd84d;

}

.cursor-ring.interactive{

  width:48px;
  height:48px;

  border-color:#22d3ee;

  box-shadow:
    0 0 18px #22d3ee,
    0 0 34px #22d3ee;

}
</style>

<style>

.cursor-trail{

  position:fixed;

  width:8px;
  height:8px;

  border-radius:999px;

  pointer-events:none;

  translate:-50% -50%;

  background:#ffd84d;

  box-shadow:
    0 0 14px #ffd84d;

  animation:trailFade .7s linear forwards;

  z-index:999998;

}

@keyframes trailFade{

  from{

    opacity:.65;

    transform:
      scale(1);

  }

  to{

    opacity:0;

    transform:
      scale(.2);

  }

}
</style>
<style>
html.custom-cursor,
html.custom-cursor * {
  cursor: none !important;
}
</style>