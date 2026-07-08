<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps<{
  currentId: number
}>()

const previousId = computed(() => Math.max(1, props.currentId - 1))
const nextId = computed(() => props.currentId + 1)
</script>

<template>
  <section class="mt-10 grid gap-4 md:grid-cols-2">
    <RouterLink
      :to="`/pokemon/${previousId}`"
      class="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:border-slate-600 hover:-translate-y-1"
    >
      <p class="text-sm text-slate-500">Previous</p>

      <h3 class="mt-2 text-lg font-semibold">← #{{ previousId.toString().padStart(4, '0') }}</h3>
    </RouterLink>

    <RouterLink
      :to="`/pokemon/${nextId}`"
      class="rounded-2xl border border-slate-800 bg-slate-900 p-6 text-right transition hover:border-slate-600 hover:-translate-y-1"
    >
      <p class="text-sm text-slate-500">Next</p>

      <h3 class="mt-2 text-lg font-semibold">#{{ nextId.toString().padStart(4, '0') }} →</h3>
    </RouterLink>
  </section>
</template>
