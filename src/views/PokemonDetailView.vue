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
import { useAssistant } from '@/composables/useAssistant'
import EmptyMascot from '@/components/mascot/EmptyStateMascot.vue'
import ErrorMascot from '@/components/mascot/ErrorMascot.vue'
import { EMPTY_SEARCH_MASCOT } from '@/constants/mascot/empty'
import { NETWORK_ERROR_MASCOT } from '@/constants/mascot/error'
import { isApiError } from '@/services/api'
import { recordViewedPokemon, recordDiscovery } from '@/services/achievement.service'

const { showAssistant } = useAssistant()
const route = useRoute()
const router = useRouter()

const pokemon = ref<PokemonDetail>()
const evolution = ref<PokemonSummary[]>([])
const forms = ref<PokemonFormsModel>()

type ViewState = 'loading' | 'ready' | 'empty' | 'error'

const state = ref<ViewState>('loading')

async function fetchPokemon(id: string) {
  state.value = 'loading'
  pokemon.value = undefined
  evolution.value = []
  forms.value = undefined

  try {
    const response = await getPokemonDetail(id)
    pokemon.value = mapPokemonDetail(response)
    recordViewedPokemon(pokemon.value.id)
    recordDiscovery(pokemon.value.name)

    state.value = 'ready'
    showAssistant({
      name: pokemon.value.name,
      title: 'Dex Entry Loaded',
      subtitle: `#${pokemon.value.id.toString().padStart(4, '0')} ${pokemon.value.name}`,
      aura: 'nature',
      duration: 1000,
    })

    await Promise.allSettled([fetchEvolution(id), fetchForms(id)])
  } catch (err: unknown) {
    if (isApiError(err) && err.status === 404) {
      state.value = 'empty'

      showAssistant({
        name: 'porygon-z',
        title: 'Pokémon Not Found',
        subtitle: 'No Pokédex entry exists.',
        aura: 'steel',
        duration: 1000,
      })
    } else {
      state.value = 'error'

      showAssistant({
        name: 'rotom',
        title: 'Transmission Lost',
        subtitle: 'Unable to contact Pokédex.',
        aura: 'steel',
        duration: 1000,
      })
    }

    return
  }
}
async function fetchEvolution(id: string) {
  try {
    evolution.value = await getEvolutionChain(id)
  } catch (error) {
    console.warn('Evolution chain failed:', error)
    evolution.value = []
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
    <LoadingSpinner v-if="state === 'loading'" />

    <EmptyMascot
      v-else-if="state === 'empty'"
      :mascot="EMPTY_SEARCH_MASCOT"
      @clear="router.push('/')"
    />

    <ErrorMascot
      v-else-if="state === 'error'"
      :mascot="NETWORK_ERROR_MASCOT"
      @retry="fetchPokemon(String(route.params.id))"
    />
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
