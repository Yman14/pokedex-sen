<script setup lang="ts">
import { ref, watch } from 'vue'

import { isFavorite, toggleFavorite } from '@/services/favorite.service'

const props = defineProps<{
  pokemonId: number
}>()

const favorite = ref(false)

watch(
  () => props.pokemonId,
  () => {
    favorite.value = isFavorite(props.pokemonId)
  },
  { immediate: true },
)

function handleClick() {
  toggleFavorite(props.pokemonId)

  favorite.value = isFavorite(props.pokemonId)
}
</script>

<template>
  <button
    class="cursor-pointer rounded-full bg-slate-800 p-3 text-2xl transition hover:scale-110"
    @click="handleClick"
  >
    {{ favorite ? '❤️' : '🤍' }}
  </button>
</template>
