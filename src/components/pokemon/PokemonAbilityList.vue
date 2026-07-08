<script setup lang="ts">
import type { PokemonAbility } from '@/models/pokemon.model'

defineProps<{
  abilities: PokemonAbility[]
}>()
</script>

<template>
  <section class="rounded-2xl bg-slate-900 p-6">
    <h2 class="mb-3 text-xl font-semibold">Abilities</h2>

    <ul class="space-y-2">
      <li
        v-for="ability in abilities"
        :key="ability.name"
        class="rounded-full bg-slate-800 px-3 py-2 capitalize"
      >
        {{ ability.name }}
      </li>
    </ul>
  </section>
</template>
