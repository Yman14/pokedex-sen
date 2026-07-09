<script setup lang="ts">
import type { EvolutionChain } from '@/models/evolution.model'
import PokemonMiniCard from './PokemonMiniCard.vue'

defineProps<{
  evolution: EvolutionChain
}>()
</script>

<template>
  <section class="rounded-2xl border border-slate-800 bg-slate-900 p-6">
    <h2 class="mb-6 text-xl font-semibold">Evolution Chain</h2>

    <div class="flex flex-wrap items-center justify-center gap-4">
      <template v-for="(pokemon, index) in evolution.pokemon" :key="pokemon.id">
        <PokemonMiniCard :id="pokemon.id" :name="pokemon.name" />

        <span v-if="index < evolution.pokemon.length - 1" class="text-2xl text-slate-500"> → </span>
      </template>
    </div>
  </section>
</template>
