<script setup lang="ts">
import { computed } from 'vue'
import PokemonTypeBadge from './PokemonTypeBadge.vue'
import FavoriteButton from './FavoriteButton.vue'
import type { PokemonDetail } from '@/models/pokemon.model'
import { getTypeColor } from '@/utils/pokemon-theme'

const props = defineProps<{
  pokemon: PokemonDetail
}>()

const accent = computed(() => getTypeColor(props.pokemon.types[0]?.name ?? ''))
</script>

<template>
  <section class="grid items-stretch gap-8 md:grid-cols-[280px_1fr]">
    <div
      class="relative flex h-full items-center justify-center overflow-hidden rounded-3xl border bg-slate-900 p-8"
      :style="{
        boxShadow: `0 0 60px ${accent}80`,
        borderColor: `${accent}50`,
      }"
    >
      <div
        class="absolute h-72 w-72 rounded-full opacity-10"
        :style="{
          backgroundColor: accent,
        }"
      />
      <img
        :src="pokemon.image"
        :alt="pokemon.name"
        class="relative z-10 h-72 scale-125 object-contain transition duration-300 hover:-translate-y-1 hover:scale-[1.35]"
      />
    </div>
    <div
      class="flex h-full flex-col justify-center rounded-3xl border bg-slate-900 p-8"
      :style="{
        boxShadow: `0 0 60px ${accent}80`,
        borderColor: `${accent}50`,
      }"
    >
      <div class="flex items-start justify-between">
        <p class="text-slate-500">#{{ pokemon.id.toString().padStart(4, '0') }}</p>

        <FavoriteButton :pokemon-id="pokemon.id" />
      </div>

      <h1 class="mt-2 text-5xl font-bold capitalize">
        {{ pokemon.name }}
      </h1>

      <div class="mt-4 flex flex-wrap gap-2">
        <PokemonTypeBadge v-for="type in pokemon.types" :key="type.name" :name="type.name" />
      </div>

      <div class="mt-8 space-y-2 text-slate-300">
        <p>
          Height:
          {{ pokemon.height }}
        </p>

        <p>
          Weight:
          {{ pokemon.weight }}
        </p>
      </div>
    </div>
  </section>
</template>
