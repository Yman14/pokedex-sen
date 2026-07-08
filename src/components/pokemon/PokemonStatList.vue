<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue'
import type { PokemonStat } from '@/models/pokemon.model'

defineProps<{
  stats: PokemonStat[]
}>()

const isLoaded = ref(false)
onMounted(() => {
  setTimeout(() => {
    isLoaded.value = true
  }, 50)
})
// onMounted(async () => {
//   await nextTick()
//   isLoaded.value = true
// })
</script>

<template>
  <section class="rounded-2xl bg-slate-900 p-6">
    <h2 class="mb-3 text-xl font-semibold">Base Stats</h2>

    <div v-for="stat in stats" :key="stat.name" class="mb-3">
      <div class="mb-1 flex justify-between">
        <span class="capitalize">
          {{ stat.name }}
        </span>

        <span>{{ stat.value }}</span>
      </div>

      <div class="h-2 rounded bg-slate-800">
        <div
          class="h-2 rounded bg-green-500 transition-all duration-1000 ease-out"
          :style="{
            width: isLoaded ? `${(Math.min(stat.value, 150) / 150) * 100}%` : '0%',
          }"
        />
      </div>
    </div>
  </section>
</template>
