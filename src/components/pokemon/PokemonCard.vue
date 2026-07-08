<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'

import type { PokemonListItem } from '@/models/pokemon.model'
import { extractPokemonId, getPokemonImage, getPokemonGif } from '@/utils/pokemon'
import { isFavorite } from '@/services/favorite.service'

const props = defineProps<{
  pokemon: PokemonListItem
}>()

const id = computed(() => extractPokemonId(props.pokemon.url))
const image = computed(() => getPokemonImage(id.value))
const gif = computed(() => getPokemonGif(id.value))
const favorite = computed(() => isFavorite(id.value))

const currentImageSrc = ref(gif.value)
const hasSwappedToFallback = ref(false)
const isLoading = ref(true)

watch(
  () => props.pokemon,
  (newPokemon) => {
    if (newPokemon?.url) {
      currentImageSrc.value = getPokemonGif(extractPokemonId(newPokemon.url))
      hasSwappedToFallback.value = false
      isLoading.value = true
    }
  },
  { immediate: true, deep: true },
)

const handleImageError = () => {
  if (!hasSwappedToFallback.value) {
    hasSwappedToFallback.value = true
    currentImageSrc.value = image.value
  } else {
    isLoading.value = false
  }
}
const handleImageLoad = () => {
  isLoading.value = false
}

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
      <div v-if="isLoading" class="absolute flex flex-col items-center justify-center gap-2">
        <div class="pokeball-spinner"></div>
        <span class="text-[10px] font-mono tracking-widest text-slate-500 uppercase animate-pulse">
          Loading...
        </span>
      </div>
      <img
        :key="currentImageSrc"
        :src="currentImageSrc"
        :alt="pokemon.name"
        class="pixelated mx-auto max-h-20 object-contain transition-all duration-300 group-hover:scale-[2]"
        :class="isLoading ? 'opacity-0 scale-0' : 'opacity-100 scale-[1.5]'"
        @error="handleImageError"
        @load="handleImageLoad"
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
.pokeball-spinner {
  width: 24px;
  height: 24px;
  background: linear-gradient(to bottom, #ef4444 45%, #1e293b 45%, #1e293b 55%, #ffffff 55%);
  border: 2px solid #1e293b;
  border-radius: 50%;
  position: relative;
  box-shadow: 0 4px 0px rgba(0, 0, 0, 0.2);
  animation: bounce-shake 0.8s infinite ease-in-out;
}

.pokeball-spinner::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 8px;
  height: 8px;
  background: #ffffff;
  border: 2px solid #1e293b;
  border-radius: 50%;
}

@keyframes bounce-shake {
  0%,
  100% {
    transform: translateY(0) scaleY(1);
  }
  40% {
    transform: translateY(-8px) scaleY(1.05);
  }
  70% {
    transform: translateY(2px) scaleY(0.95);
  }
}
</style>
