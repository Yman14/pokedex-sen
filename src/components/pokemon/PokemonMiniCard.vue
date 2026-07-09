<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import { usePokemonImage } from '@/composables/usePokemonImage'

const props = defineProps<{
  id: number
  name: string
}>()

const id = computed(() => props.id)
const name = computed(() => props.name)

const { image, isLoading, handleError, handleLoad } = usePokemonImage(name, id)
</script>

<template>
  <RouterLink
    :to="`/pokemon/${id}`"
    class="group flex w-36 flex-col items-center rounded-xl border border-slate-700 bg-slate-800 p-4 transition hover:-translate-y-1 hover:border-slate-500 hover:bg-slate-700"
  >
    <div class="relative flex h-24 w-24 items-center justify-center">
      <LoadingSpinner v-if="isLoading" class="absolute" />

      <img
        :key="image"
        :src="image"
        :alt="name"
        class="pixelated max-h-20 transition duration-300 group-hover:scale-125"
        :class="isLoading ? 'opacity-0 scale-0' : 'opacity-100'"
        @error="handleError"
        @load="handleLoad"
      />
    </div>

    <p class="mt-3 text-xs text-slate-500">#{{ id.toString().padStart(4, '0') }}</p>

    <p class="mt-1 text-center font-semibold capitalize">
      {{ name }}
    </p>
  </RouterLink>
</template>

<style scoped>
.pixelated {
  image-rendering: pixelated;
}
</style>
