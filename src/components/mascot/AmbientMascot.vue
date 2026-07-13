<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'

import { AMBIENT_MASCOTS } from '@/constants/mascot/ambient'
import { getCachedMascotGif } from '@/utils/mascot'

const visible = ref(false)

const mascot = ref(
  AMBIENT_MASCOTS[0] ?? {
    name: 'pikachu',
    type: 'ground',
  },
)

const direction = ref<'left' | 'right'>('left')

const top = ref(0)

const duration = ref(12)

const scale = ref(1)

const opacity = ref(0.75)

const shiny = ref(false)

let timeout: ReturnType<typeof setTimeout>

const image = computed(() => {
  return getCachedMascotGif(mascot.value.name)
})

function random(min: number, max: number) {
  return Math.random() * (max - min) + min
}

function chooseRandomMascot() {
  mascot.value = AMBIENT_MASCOTS[Math.floor(Math.random() * AMBIENT_MASCOTS.length)]!

  direction.value = Math.random() > 0.5 ? 'left' : 'right'

  duration.value = random(10, 15)

  scale.value = random(0.8, 1.25)

  opacity.value = random(0.45, 0.85)

  shiny.value = Math.random() < 0.05

  if (mascot.value.type === 'ground') {
    top.value = window.innerHeight - random(120, 180)
  } else {
    top.value = random(80, 320)
  }
}

function spawn() {
  chooseRandomMascot()

  visible.value = true

  setTimeout(() => {
    visible.value = false

    scheduleNext()
  }, duration.value * 1000)
}

function scheduleNext() {
  timeout = setTimeout(spawn, random(60000, 180000))
}

onMounted(() => {
  timeout = setTimeout(spawn, random(10000, 20000))
})

onUnmounted(() => {
  clearTimeout(timeout)
})
</script>

<template>
  <Transition name="ambient">
    <img
      v-if="visible"
      :src="image"
      :alt="mascot.name"
      class="ambient pixelated"
      :class="[direction, mascot.type]"
      :style="{
        top: `${top}px`,
        '--duration': `${duration}s`,
        '--scale': scale,
        '--opacity': opacity,
      }"
    />
  </Transition>
</template>

<style scoped>
.pixelated {
  image-rendering: pixelated;
}

.ambient {
  position: fixed;

  width: 72px;

  pointer-events: none;

  z-index: 5;

  opacity: var(--opacity);

  transform: scale(var(--scale));

  filter: drop-shadow(0 0 10px rgba(255, 255, 255, 0.12));

  will-change: transform, left, right;
}

.left {
  left: -120px;

  animation: walk-left var(--duration) linear;
}

.right {
  right: -120px;

  animation: walk-right var(--duration) linear;
}

.flying {
  animation-name: fly-left;
}

.right.flying {
  animation-name: fly-right;
}

@keyframes walk-left {
  from {
    left: -120px;
  }

  to {
    left: calc(100vw + 120px);
  }
}

@keyframes walk-right {
  from {
    right: -120px;
  }

  to {
    right: calc(100vw + 120px);
  }
}

@keyframes fly-left {
  0% {
    left: -120px;
    transform: translateY(0) scale(var(--scale));
  }

  25% {
    transform: translateY(-15px) scale(var(--scale));
  }

  50% {
    transform: translateY(10px) scale(var(--scale));
  }

  75% {
    transform: translateY(-12px) scale(var(--scale));
  }

  100% {
    left: calc(100vw + 120px);
    transform: translateY(0) scale(var(--scale));
  }
}

@keyframes fly-right {
  0% {
    right: -120px;
    transform: translateY(0) scale(var(--scale));
  }

  25% {
    transform: translateY(-15px) scale(var(--scale));
  }

  50% {
    transform: translateY(10px) scale(var(--scale));
  }

  75% {
    transform: translateY(-12px) scale(var(--scale));
  }

  100% {
    right: calc(100vw + 120px);
    transform: translateY(0) scale(var(--scale));
  }
}

.ambient-enter-active,
.ambient-leave-active {
  transition: opacity 0.4s;
}

.ambient-enter-from,
.ambient-leave-to {
  opacity: 0;
}
</style>
