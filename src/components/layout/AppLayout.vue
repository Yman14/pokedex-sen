<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="min-h-screen flex flex-col bg-slate-950 text-white">
    <header class="border-b border-slate-800">
      <div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <h1 class="text-xl font-bold">Pokédex Sen</h1>

        <nav class="flex gap-6">
          <RouterLink to="/">Home</RouterLink>
          <RouterLink to="/favorites">Favorites</RouterLink>
        </nav>
      </div>
    </header>
    <main class="flex-1">
      <slot />
    </main>
    <footer class="border-t border-slate-800">
      <div class="mx-auto max-w-7xl p-6 text-center text-sm text-slate-500">
        Built with Vue 3 · TypeScript · PokéAPI
      </div>
    </footer>
  </div>
</template>
