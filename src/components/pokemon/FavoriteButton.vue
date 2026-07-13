<script setup lang="ts">
import { computed } from 'vue'

import { isFavorite, toggleFavorite } from '@/services/favorite.service'
import { useAssistant } from '@/composables/useAssistant'
import { recordFavorite } from '@/services/achievement.service'

const props = defineProps<{
  pokemonId: number
  pokemonName: string
}>()

const { showAssistant } = useAssistant()
const pokemon = capitalize(props.pokemonName)

const favorite = computed(() => isFavorite(props.pokemonId))

function handleClick() {
  const adding = !favorite.value

  toggleFavorite(props.pokemonId)

  if (adding) {
    recordFavorite()
  }

  showAssistant({
    name: props.pokemonName,
    title: adding ? 'Added to Favorites' : 'Removed from Favorites',
    subtitle: adding ? `${pokemon} has been bookmarked.` : `${pokemon} has been removed.`,
    aura: 'nature',
  })
}
function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}
</script>

<template>
  <button
    class="cursor-pointer rounded-full p-2 text-slate-400 transition-all duration-200 hover:scale-110 hover:text-red-500"
    @click.stop="handleClick"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      class="h-6 w-6"
      :class="favorite ? 'fill-red-500 text-red-500' : 'fill-none'"
      fill="currentColor"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path
        d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"
      />
    </svg>
  </button>
</template>
