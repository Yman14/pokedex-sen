<script setup lang="ts">
import { onMounted, ref, computed, watch, onUnmounted, nextTick } from 'vue'
import { getPokemonList } from '@/services/pokemon.service'
import PokemonCard from '@/components/pokemon/PokemonCard.vue'
import { extractPokemonId } from '@/utils/pokemon'
import SearchBar from '@/components/common/SearchBar.vue'
import { getPokemonSummaries } from '@/services/pokemon-summary.service'
import type { PokemonSummary } from '@/models/pokemon-summary.model'
import HeroMascot from '@/components/mascot/HeroMascot.vue'
import EmptyStateMascot from '@/components/mascot/EmptyStateMascot.vue'
import { EMPTY_SEARCH_MASCOT } from '@/constants/mascot/empty'
import ErrorMascot from '@/components/mascot/ErrorMascot.vue'
import { NETWORK_ERROR_MASCOT } from '@/constants/mascot'
import { useAssistant } from '@/composables/useAssistant'
import { ASSISTANT_MESSAGES } from '@/constants/mascot/assistant'
import { recordSearch } from '@/services/achievement.service'

const PAGE_SIZE = 40

const { showAssistant } = useAssistant()

// const pokemon = ref<PokemonListItem[]>([])
const pokemon = ref<PokemonSummary[]>([])
const loading = ref(true)
const error = ref('')
const search = ref('')
const visibleCount = ref(PAGE_SIZE)
const loadMoreTrigger = ref<HTMLElement | null>(null)

let observer: IntersectionObserver | null = null

async function loadPokemon() {
  loading.value = true
  error.value = ''

  try {
    const response = await getPokemonList()

    const ids = response.results.map((pokemon) => extractPokemonId(pokemon.url))
    pokemon.value = await getPokemonSummaries(ids)
  } catch {
    error.value = 'Failed to load Pokémon data.'
  } finally {
    loading.value = false
  }
}

const filteredPokemon = computed(() => {
  const query = search.value.trim().toLowerCase()
  if (!query) return pokemon.value

  return pokemon.value.filter((pokemon) => {
    return pokemon.name.toLowerCase().includes(query) || pokemon.id.toString() === query
  })
})
const visiblePokemon = computed(() => {
  return filteredPokemon.value.slice(0, visibleCount.value)
})

function loadMore() {
  if (visibleCount.value >= filteredPokemon.value.length) {
    return
  }
  visibleCount.value += PAGE_SIZE
}

let searchTimeout: number
watch(search, () => {
  visibleCount.value = PAGE_SIZE
  clearTimeout(searchTimeout)

  searchTimeout = window.setTimeout(() => {
    if (search.value.trim()) {
      recordSearch()
    }
  }, 500)

  if (observer) {
    observer.disconnect()
    observer = null
  }
  nextTick(() => {
    setupObserver()
  })

  // if (observer && loadMoreTrigger.value) {
  //   observer.disconnect()
  //   nextTick(() => {
  //     if (loadMoreTrigger.value) {
  //       observer?.observe(loadMoreTrigger.value)
  //     }
  //   })
  // }
})

function setupObserver() {
  if (!loadMoreTrigger.value) {
    return
  }
  if (observer) {
    observer.disconnect()
  }
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry?.isIntersecting && !loading.value) {
        loadMore()
      }
    },
    {
      rootMargin: '300px',
    },
  )

  observer.observe(loadMoreTrigger.value)
}

onMounted(async () => {
  await loadPokemon()

  setupObserver()
})
onUnmounted(() => {
  observer?.disconnect()
})
onMounted(() => {
  showAssistant(ASSISTANT_MESSAGES.loading)
})
</script>

<template>
  <section class="mx-auto max-w-7xl p-8">
    <!-- <h1 class="text-4xl font-bold">Pokédex Sen</h1>
    <p class="mt-2 text-slate-400">Discover every Pokémon.</p> -->
    <HeroMascot />

    <SearchBar v-model="search" />

    <div class="mt-3 flex items-center justify-between text-sm text-slate-400">
      <span> Showing {{ filteredPokemon.length }} of {{ pokemon.length }} Pokémon </span>

      <button v-if="search" class="transition hover:text-white" @click="search = ''">Clear</button>
    </div>

    <div v-if="loading" class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <div v-for="i in 8" :key="i" class="h-64 animate-pulse rounded-2xl bg-slate-800" />
    </div>

    <ErrorMascot
      v-else-if="error"
      class="mt-16"
      :mascot="NETWORK_ERROR_MASCOT"
      @retry="loadPokemon"
    />

    <div
      v-else-if="filteredPokemon.length"
      class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      <PokemonCard v-for="item in visiblePokemon" :key="item.name" :pokemon="item" />
    </div>

    <EmptyStateMascot v-else class="mt-16" :mascot="EMPTY_SEARCH_MASCOT" @clear="search = ''" />

    <div
      v-if="visiblePokemon.length < filteredPokemon.length"
      ref="loadMoreTrigger"
      class="flex h-20 items-center justify-center"
    >
      <!-- <div class="text-sm text-slate-500">Loading more Pokémon...</div> -->
    </div>
  </section>
</template>
