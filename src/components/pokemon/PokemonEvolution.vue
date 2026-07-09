<script setup lang="ts">
import type { EvolutionChain } from '@/models/evolution.model'
import PokemonCollection from '@/components/pokemon/PokemonCollection.vue'

defineProps<{
  evolution: EvolutionChain
}>()
</script>

<template>
  <PokemonCollection title="Evolution Chain" :pokemons="evolution.pokemon" />
</template>
