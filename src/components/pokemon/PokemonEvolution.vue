<script setup lang="ts">
import type { PokemonSummary } from '@/models/pokemon-summary.model'
import PokemonCollection from '@/components/pokemon/PokemonCollection.vue'

defineProps<{
  evolution: PokemonSummary[]
}>()
</script>

<template>
  <PokemonCollection
    v-if="evolution.length"
    title="Evolution Chain"
    :pokemons="evolution"
    show-arrows
  />
</template>
