<script setup lang="ts">
import { RouterLink } from 'vue-router'
import CustomCursor from '@/components/common/CustomCursor.vue'
import AssistantMascot from '@/components//mascot/AssistantMacot.vue'
import AmbientMascot from '../mascot/AmbientMascot.vue'
import { settings } from '@/services/settings.service'
import { useProtocol } from '@/composables/useProtocol'

const { protocol } = useProtocol()
</script>
<template>
  <div class="min-h-screen flex flex-col bg-slate-950 text-white">
    <CustomCursor v-if="settings.customCursorEnabled" />
    <AssistantMascot />
    <AmbientMascot />
    <header class="sticky top-0 z-50 border-b border-slate-800/60 bg-slate-950/80 backdrop-blur-xl">
      <div
        class="mx-auto flex flex-col sm:flex-row min-h-16 gap-4 sm:gap-0 max-w-7xl items-center justify-between p-4 sm:px-6"
      >
        <RouterLink to="/" class="flex items-center gap-3">
          <div
            class="flex h-9 w-9 items-center justify-center rounded-full border border-red-500/40 bg-slate-900"
            @click="protocol"
          >
            🔴
          </div>

          <span class="text-xl font-bold tracking-wide"> Pokédex Sen </span>
        </RouterLink>

        <nav class="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-sm sm:text-base">
          <RouterLink to="/" class="transition hover:text-cyan-300" active-class="text-cyan-400">
            Home
          </RouterLink>

          <RouterLink
            to="/favorites"
            class="transition hover:text-cyan-300"
            active-class="text-cyan-400"
          >
            Favorites
          </RouterLink>

          <RouterLink
            to="/achievements"
            class="transition hover:text-cyan-300"
            active-class="text-cyan-400"
          >
            Achievements
          </RouterLink>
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
