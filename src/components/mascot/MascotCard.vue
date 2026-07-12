<script setup lang="ts">
import { computed } from 'vue'

import { getCachedMascotGif } from '@/utils/mascot'
import { getMascotTheme } from '@/utils/mascot-theme'

const props = defineProps<{
  name: string
  title: string
  subtitle: string
  button?: string
}>()

defineEmits<{
  action: []
}>()

const image = computed(() => getCachedMascotGif(props.name))
const theme = computed(() => getMascotTheme(props.name))
</script>

<template>
  <div
    class="relative overflow-hidden rounded-3xl border bg-slate-900/70 p-10 text-center backdrop-blur-xl"
    :style="{
      borderColor: `${theme.primary}40`,
    }"
  >
    <div
      class="pointer-events-none absolute inset-0 opacity-20"
      :style="{
        background: `radial-gradient(circle, ${theme.primary} 0%, transparent 70%)`,
      }"
    />

    <div class="relative z-10">

      <img
        :src="image"
        :alt="name"
        class="mx-auto h-44 pixelated floating"
      />

      <h2 class="mt-6 text-3xl font-bold">
        {{ title }}
      </h2>

      <p class="mt-3 text-slate-400">
        {{ subtitle }}
      </p>

      <button
        v-if="button"
        class="cursor-pointer mt-8 rounded-full bg-slate-800 px-6 py-3 transition hover:bg-slate-700"
        @click="$emit('action')"
      >
        {{ button }}
      </button>

    </div>
  </div>
</template>

<style scoped>
.pixelated {
  image-rendering: pixelated;
}

.floating {
  animation: float 4s ease-in-out infinite;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-10px);
  }
}
</style>