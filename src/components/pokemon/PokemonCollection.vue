<script setup lang="ts">
import PokemonMiniCard from './PokemonMiniCard.vue'

defineProps<{
  title: string
  pokemons: {
    id: number
    name: string
  }[]
}>()
</script>

<template>
  <section class="rounded-2xl border border-slate-800 bg-slate-900 p-6">
    <h2 class="mb-6 text-xl font-semibold">
      {{ title }}
    </h2>

    <div class="flex flex-wrap items-center justify-center gap-4">
      <template v-for="(pokemon, index) in pokemons" :key="pokemon.id">
        <PokemonMiniCard :id="pokemon.id" :name="pokemon.name" />
        <span v-if="index < pokemons.length - 1" class="text-2xl text-slate-500"> → </span>
      </template>
    </div>
  </section>
</template>
