<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { mapPokemonDetail } from '@/mapper/pokemon.mapper'
import { getPokemonDetail, getEvolutionChain, getPokemonForms } from '@/services/pokemon.service'
import type { PokemonDetail } from '@/models/pokemon.model'
import PokemonHero from '@/components/pokemon/PokemonHero.vue'
import PokemonStatList from '@/components/pokemon/PokemonStatList.vue'
import PokemonAbilityList from '@/components/pokemon/PokemonAbilityList.vue'
import PokemonNavigation from '@/components/pokemon/PokemonNavigation.vue'
import PokemonEvolution from '@/components/pokemon/PokemonEvolution.vue'
import type { PokemonSummary } from '@/models/pokemon-summary.model'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import PokemonForms from '@/components/pokemon/PokemonForm.vue'
import type { PokemonForms as PokemonFormsModel } from '@/models/form.model'

const route = useRoute()
const router = useRouter()

const pokemon = ref<PokemonDetail>()
const evolution = ref<PokemonSummary[]>([])
const forms = ref<PokemonFormsModel>()

const loading = ref(true)
const error = ref('')

async function fetchPokemon(id: string) {
  loading.value = true
  error.value = ''
  pokemon.value = undefined
  // evolution.value = undefined
  forms.value = undefined

  try {
    const response = await getPokemonDetail(id)
    pokemon.value = mapPokemonDetail(response)

    await Promise.allSettled([fetchEvolution(id), fetchForms(id)])
  } catch {
    error.value = 'Failed to load Pokémon.'
  } finally {
    loading.value = false
  }
}
async function fetchEvolution(id: string) {
  try {
    evolution.value = await getEvolutionChain(id)
  } catch (error) {
    console.warn('Evolution chain failed:', error)
    // evolution.value = undefined
  }
}

async function fetchForms(id: string) {
  try {
    forms.value = await getPokemonForms(id)
  } catch (error) {
    console.warn('Forms failed:', error)
    forms.value = undefined
  }
}

watch(
  () => route.params.id,
  (newId) => {
    const targetId = Array.isArray(newId) ? newId[0] : newId
    if (targetId) {
      fetchPokemon(targetId)
    }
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
    <div v-if="loading">
      <LoadingSpinner />
    </div>

    <div v-else-if="error" class="text-red-500">
      {{ error }}
    </div>
    <template v-else-if="pokemon">
      <section class="mt-10 grid gap-8">
        <!-- <div class="grid gap-10 md:grid-cols-2"> -->
        <PokemonHero :pokemon="pokemon" />
        <div class="grid gap-10 md:grid-cols-[280px_1fr]">
          <PokemonAbilityList :abilities="pokemon.abilities" />
          <PokemonStatList :stats="pokemon.stats" />
        </div>
      </section>
      <PokemonNavigation v-if="pokemon" :current-id="pokemon.id" />
      <PokemonEvolution v-if="evolution.length" class="mt-8" :evolution="evolution" />
      <PokemonForms v-if="forms" :forms="forms" />
    </template>
  </section>
</template>
