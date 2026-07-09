<script setup lang="ts">
import { onMounted, ref, computed, watch, onUnmounted } from 'vue'
import { getPokemonList } from '@/services/pokemon.service'
import type { PokemonListItem } from '@/models/pokemon.model'
import PokemonCard from '@/components/pokemon/PokemonCard.vue'
import { extractPokemonId } from '@/utils/pokemon'

const PAGE_SIZE = 40

const pokemon = ref<PokemonListItem[]>([])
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

    pokemon.value = response.results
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
    const id = extractPokemonId(pokemon.url)
    return pokemon.name.toLowerCase().includes(query) || id.toString() === query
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

watch(search, () => {
  visibleCount.value = PAGE_SIZE
})

function setupObserver() {
  if (!loadMoreTrigger.value) {
    return
  }

  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry?.isIntersecting) {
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
</script>

<template>
  <section class="mx-auto max-w-7xl p-8">
    <h1 class="text-4xl font-bold">Pokédex Sen</h1>
    <p class="mt-2 text-slate-400">Discover every Pokémon.</p>
    <div class="relative mt-8">
      <svg
        class="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M21 21l-4.35-4.35M16 10a6 6 0 11-12 0 6 6 0 0112 0z"
        />
      </svg>
      <input
        v-model="search"
        type="text"
        placeholder="Search Pokémon..."
        class="w-full rounded-xl border border-slate-700 bg-slate-900 py-3 pl-12 pr-4 outline-none transition focus:border-blue-500"
      />
    </div>
    <div class="mt-3 flex items-center justify-between text-sm text-slate-400">
      <span> Showing {{ filteredPokemon.length }} of {{ pokemon.length }} Pokémon </span>

      <button v-if="search" class="transition hover:text-white" @click="search = ''">Clear</button>
    </div>

    <div v-if="loading" class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <div v-for="i in 8" :key="i" class="h-64 animate-pulse rounded-2xl bg-slate-800" />
    </div>

    <div v-else-if="error" class="mt-8 text-red-500">
      {{ error }}
    </div>

    <div
      v-else-if="filteredPokemon.length"
      class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      <PokemonCard v-for="item in visiblePokemon" :key="item.name" :pokemon="item" />
    </div>

    <div v-else class="mt-16 flex flex-col items-center justify-center text-center">
      <p class="text-2xl font-semibold">No Pokémon found</p>

      <p class="mt-2 text-slate-500">Try searching by another name or Pokédex number.</p>
    </div>

    <div
      v-if="visiblePokemon.length < filteredPokemon.length"
      ref="loadMoreTrigger"
      class="flex h-20 items-center justify-center"
    >
      <div class="text-sm text-slate-500">Loading more Pokémon...</div>
    </div>
  </section>
</template>
