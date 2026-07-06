<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { getPokemonList } from '@/services/pokemon.service'
import type { PokemonListItem } from '@/types/pokemon'

const pokemon = ref<PokemonListItem[]>([])
const loading = ref(true)
const error = ref('')

async function loadPokemon() {
  loading.value = true
  error.value = ''
  try {
    const response = await getPokemonList()

    pokemon.value = response.results
  } catch {
    error.value = 'Failed to load Pokémon data.'
  } finally {
    loading.value = false
  }
}

onMounted(loadPokemon)
</script>

<template>
  <section class="mx-auto max-w-7xl p-8">
    <h1 class="text-4xl font-bold">Pokédex Sen</h1>
    <p class="mt-2 text-slate-400">Discover every Pokémon.</p>
    <div v-if="loading" class="mt-8">Loading...</div>
    <div v-else-if="error" class="mt-8 text-red-500">
      {{ error }}
    </div>
    <ul v-else class="mt-8 space-y-2">
      <li v-for="item in pokemon" :key="item.name">
        {{ item.name }}
      </li>
    </ul>
  </section>
</template>
