<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'

import type { PokemonListItem } from '@/models/pokemon.model'
import { extractPokemonId } from '@/utils/pokemon'
import { isFavorite } from '@/services/favorite.service'
import { usePokemonImage } from '@/composables/usePokemonImage'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'

const props = defineProps<{
  pokemon: PokemonListItem
}>()

const name = computed(() => props.pokemon.name)
const id = computed(() => extractPokemonId(props.pokemon.url))
const favorite = computed(() => isFavorite(id.value))

const { image, isLoading, handleError, handleLoad } = usePokemonImage(name, id)

const router = useRouter()
function goToPokemonDetail() {
  router.push({
    name: 'pokemon-detail',
    params: {
      id: id.value,
    },
  })
}
</script>

<template>
  <article
    class="group relative cursor-pointer rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:-translate-y-1 hover:border-slate-600"
    @click="goToPokemonDetail"
  >
    <div v-if="favorite" class="absolute right-4 top-4 text-xl">❤️</div>
    <div class="flex h-32 w-full items-center justify-center">
      <div v-if="isLoading" class="absolute">
        <LoadingSpinner />
      </div>
      <img
        :key="image"
        :src="image"
        :alt="pokemon.name"
        class="pixelated mx-auto max-h-20 object-contain transition-all duration-300 group-hover:scale-[2]"
        :class="isLoading ? 'opacity-0 scale-0' : 'opacity-100 scale-[1.5]'"
        @error="handleError"
        @load="handleLoad"
      />
    </div>

    <p class="mt-4 text-sm text-slate-500">#{{ id.toString().padStart(4, '0') }}</p>

    <h2 class="mt-1 text-lg font-bold capitalize">
      {{ pokemon.name }}
    </h2>
  </article>
</template>

<style scoped>
.pixelated {
  image-rendering: pixelated;
}
</style>
