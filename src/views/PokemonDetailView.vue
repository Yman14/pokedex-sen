<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()
const pokemonId = route.params.id
</script>

<template>
  <main>
    <section class="mx-auto max-w-7xl p-8">
      <!-- <h1 class="text-4xl font-bold">Pokémon Detail View - ID: {{ pokemonId }}</h1> -->
      <h1 class="text-4xl font-bold">Pokémon #{{ pokemonId }}</h1>

      <p class="mt-4 text-slate-400">Details page coming soon...</p>
    </section>
  </main>
</template>
