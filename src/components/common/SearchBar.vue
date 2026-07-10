<script setup lang="ts">
const model = defineModel<string>()
</script>

<template>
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
      v-model="model"
      type="text"
      placeholder="Search Pokémon..."
      class="w-full rounded-xl border border-slate-700 bg-slate-900 py-3 pl-12 pr-4 outline-none transition focus:border-blue-500"
    />
  </div>
</template>
