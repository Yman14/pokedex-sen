<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { mapPokemonDetail } from '@/mapper/pokemon.mapper'
import { getPokemonDetail } from '@/services/pokemon.service'
import type { PokemonDetail } from '@/models/pokemon.model'
import PokemonHero from '@/components/pokemon/PokemonHero.vue'
import PokemonStatList from '@/components/pokemon/PokemonStatList.vue'
import PokemonAbilityList from '@/components/pokemon/PokemonAbilityList.vue'
import PokemonNavigation from '@/components/pokemon/PokemonNavigation.vue'

const route = useRoute()
const router = useRouter()

const pokemon = ref<PokemonDetail>()

const loading = ref(true)

const error = ref('')

async function loadPokemon() {
  loading.value = true

  try {
    const response = await getPokemonDetail(route.params.id as string)

    pokemon.value = mapPokemonDetail(response)
  } catch {
    error.value = 'Failed to load Pokémon.'
  } finally {
    loading.value = false
  }
}

watch(
  () => route.params.id,
  () => {
    loadPokemon()
  },
  { immediate: true },
)
</script>

<template>
  <section class="mx-auto max-w-5xl p-8">
    <button
      class="mb-8 cursor-pointer rounded bg-slate-800 px-4 py-2 hover:bg-slate-700"
      @click="router.back()"
    >
      ← Back
    </button>
    <div v-if="loading">Loading...</div>

    <div v-else-if="error" class="text-red-500">
      {{ error }}
    </div>
    <section v-else-if="pokemon" class="mt-10 grid gap-8">
      <!-- <div class="grid gap-10 md:grid-cols-2"> -->
      <PokemonHero :pokemon="pokemon" />
      <div class="grid gap-10 md:grid-cols-[280px_1fr]">
        <PokemonAbilityList :abilities="pokemon.abilities" />
        <PokemonStatList :stats="pokemon.stats" />
      </div>
    </section>
    <PokemonNavigation v-if="pokemon" :current-id="pokemon.id" />
  </section>
</template>
