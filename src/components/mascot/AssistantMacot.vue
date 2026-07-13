<script setup lang="ts">
import { computed } from 'vue'

import { useAssistant } from '@/composables/useAssistant'
import { getCachedMascotGif } from '@/utils/mascot'
import { getMascotTheme } from '@/utils/mascot-theme'

const { mascot, visible } = useAssistant()

const image = computed(() => (mascot.value ? getCachedMascotGif(mascot.value.name) : ''))

const theme = computed(() =>
  mascot.value ? getMascotTheme(mascot.value.name) : getMascotTheme('rotom'),
)
</script>

<template>
  <Transition name="assistant">
    <div
      v-if="visible && mascot"
      class="assistant"
      :style="{
        '--primary': theme.primary,
      }"
    >
      <div class="accent" />

      <img :src="image" :alt="mascot.name" class="sprite" />

      <div class="content">
        <span class="system"> POKÉDEX AI </span>

        <h3>
          {{ mascot.title }}
        </h3>

        <p>
          {{ mascot.subtitle }}
        </p>
      </div>

      <div class="pulse" />
    </div>
  </Transition>
</template>

<style scoped>
.assistant {
  position: fixed;
  right: 24px;
  bottom: 24px;

  width: 330px;

  display: flex;
  align-items: center;
  gap: 16px;

  padding: 16px 18px;

  border-radius: 18px;

  border: 1px solid color-mix(in srgb, var(--primary) 35%, transparent);

  background: rgba(10, 15, 28, 0.92);

  backdrop-filter: blur(18px);

  overflow: hidden;

  box-shadow:
    0 12px 40px rgba(0, 0, 0, 0.45),
    0 0 24px color-mix(in srgb, var(--primary) 18%, transparent);

  z-index: 999;
}

.accent {
  position: absolute;

  left: 0;
  top: 0;
  bottom: 0;

  width: 4px;

  background: var(--primary);
}

.sprite {
  width: 76px;
  height: 76px;

  flex-shrink: 0;

  image-rendering: pixelated;

  animation: float 3s ease-in-out infinite;
}

.content {
  flex: 1;
}

.system {
  display: inline-block;

  margin-bottom: 4px;

  color: var(--primary);

  font-size: 0.68rem;

  font-weight: 700;

  letter-spacing: 0.18em;
}

h3 {
  font-size: 1.1rem;

  font-weight: 700;

  margin-bottom: 2px;
}

p {
  color: rgb(148 163 184);

  font-size: 0.9rem;

  line-height: 1.4;
}

.pulse {
  width: 10px;
  height: 10px;

  border-radius: 999px;

  background: var(--primary);

  box-shadow: 0 0 12px var(--primary);

  animation: pulse 1.6s infinite;
}

.assistant-enter-active,
.assistant-leave-active {
  transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.assistant-enter-from,
.assistant-leave-to {
  opacity: 0;
  transform: translateX(60px) scale(0.92);
}

@keyframes float {
  50% {
    transform: translateY(-5px);
  }
}

@keyframes pulse {
  50% {
    transform: scale(1.35);
    opacity: 0.35;
  }
}
</style>
