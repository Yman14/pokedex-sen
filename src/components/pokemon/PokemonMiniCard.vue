<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import { usePokemonImage } from '@/composables/usePokemonImage'
import type { PokemonSummary } from '@/models/pokemon-summary.model'
import { getTypeColor } from '@/utils/pokemon-theme'
import PokemonTypeBadge from './PokemonTypeBadge.vue'

const props = defineProps<{
  pokemon: PokemonSummary
}>()

const id = computed(() => props.pokemon.id)
const name = computed(() => props.pokemon.name)

const { image, isLoading, handleError, handleLoad } = usePokemonImage(name, id)
const accent = computed(() => getTypeColor(props.pokemon.types[0]?.name ?? ''))
</script>

<template>
  <RouterLink
    :to="`/pokemon/${id}`"
    class="group relative flex w-44 min-h-64 flex-col items-center overflow-hidden rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-2"
    :style="{
      borderColor: `${accent}55`,
      boxShadow: `0 0 24px ${accent}22`,
    }"
  >
    <div class="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
      <div
        class="absolute left-1/2 top-0 h-40 w-40 -translate-x-1/2 rounded-full blur-3xl"
        :style="{
          backgroundColor: `${accent}30`,
        }"
      />
    </div>
    <div class="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/5 to-transparent"></div>
    <div class="relative flex h-28 w-full items-center justify-center">
      <LoadingSpinner v-if="isLoading" class="absolute" />
      <img
        :key="image"
        :src="image"
        :alt="name"
        class="pixelated relative z-10 max-h-24 transition duration-300 group-hover:scale-140"
        :class="isLoading ? 'scale-75 opacity-0' : 'scale-100 opacity-100'"
        @error="handleError"
        @load="handleLoad"
      />
    </div>

    <p class="mt-4 text-xs font-mono tracking-widest text-slate-500">
      #{{ id.toString().padStart(4, '0') }}
    </p>

    <p
      class="mt-2 min-h-[4rem] text-center text-lg font-bold capitalize transition-colors duration-300 group-hover:text-white"
    >
      {{ name }}
    </p>
    <div class="mt-3 flex h-14 flex-wrap content-start justify-center gap-1">
      <PokemonTypeBadge v-for="type in pokemon.types" :key="type.name" :name="type.name" />
    </div>
  </RouterLink>
</template>

<style scoped>
.pixelated {
  image-rendering: pixelated;
}
</style>
