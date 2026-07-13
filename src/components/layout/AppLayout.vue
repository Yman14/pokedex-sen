<script setup lang="ts">
import { RouterLink } from 'vue-router'
// import CustomCursor from '@/components/common/CustomCursor.vue'
import AssistantMascot from '@/components//mascot/AssistantMacot.vue'
import AmbientMascot from '../mascot/AmbientMascot.vue'
</script>

<template>
  <div class="min-h-screen flex flex-col bg-slate-950 text-white">
    <!-- <CustomCursor /> -->
    <AssistantMascot />
    <AmbientMascot />
    <header class="sticky top-0 z-50 border-b border-slate-800/60 bg-slate-950/80 backdrop-blur-xl">
      <div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <RouterLink to="/" class="flex items-center gap-3">
          <div
            class="flex h-9 w-9 items-center justify-center rounded-full border border-red-500/40 bg-slate-900"
          >
            🔴
          </div>

          <span class="text-xl font-bold tracking-wide"> Pokédex Sen </span>
        </RouterLink>

        <nav class="flex items-center gap-8">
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
