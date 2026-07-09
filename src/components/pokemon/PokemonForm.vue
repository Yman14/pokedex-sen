<script setup lang="ts">
import PokemonCollection from './PokemonCollection.vue'

import type { PokemonForms } from '@/models/form.model'

defineProps<{
  forms: PokemonForms
}>()
</script>

<template>
  <PokemonCollection title="Forms" :pokemons="forms.pokemon" />
</template>
