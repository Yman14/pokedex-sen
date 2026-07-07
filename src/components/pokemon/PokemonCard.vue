<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'

import type { PokemonListItem } from '@/types/pokemon'
import { extractPokemonId, getPokemonImage, getPokemonGif } from '@/utils/pokemon'

const props = defineProps<{
  pokemon: PokemonListItem
}>()

const id = computed(() => extractPokemonId(props.pokemon.url))

const image = computed(() => getPokemonImage(id.value))
const gif = computed(() => getPokemonGif(id.value))

const currentImageSrc = ref(gif.value)

const handleImageError = () => {
  currentImageSrc.value = image.value
}

const router = useRouter()
function goToPokemonDetail() {
  router.push(`/pokemon/${id.value}`)
}
</script>

<template>
  <article
    class="group cursor-pointer rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:-translate-y-1 hover:border-slate-600"
    @click="goToPokemonDetail"
  >
    <!-- <img
      :src="image"
      :alt="pokemon.name"
      class="mx-auto h-32 w-32 object-contain transition group-hover:scale-110"
    /> -->
    <div class="flex h-32 w-full items-center justify-center">
      <img
        :src="currentImageSrc"
        :alt="pokemon.name"
        class="pixelated mx-auto scale-[1.5] object-contain transition duration-300 group-hover:scale-[2]"
        @error="handleImageError"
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
