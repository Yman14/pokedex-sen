<script setup lang="ts">
import { ref, watch } from 'vue'

import PokemonCollection from '@/components/pokemon/PokemonCollection.vue'

import { getPokemonSummaries } from '@/services/pokemon-summary.service'
import { useFavoriteIds } from '@/services/favorite.service'

import type { PokemonSummary } from '@/models/pokemon-summary.model'

const favoriteIds = useFavoriteIds()

const pokemon = ref<PokemonSummary[]>([])
const loading = ref(false)

watch(
  favoriteIds,
  async (ids) => {
    loading.value = true

    try {
      pokemon.value = await getPokemonSummaries(ids)
    } finally {
      loading.value = false
    }
  },
  {
    immediate: true,
  },
)
</script>

<template>
  <main class="container mx-auto p-6">
    <PokemonCollection
      v-if="pokemon.length"
      title="Favorites"
      :pokemons="pokemon"
      :loading="loading"
    />
    <div v-else-if="!loading" class="py-20 text-center text-slate-400">
      <p class="text-2xl">🤍</p>
      <p>No favorite Pokémon yet.</p>
    </div>
  </main>
</template>
