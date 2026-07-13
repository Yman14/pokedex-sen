<script setup lang="ts">
import { computed } from 'vue'
import {
  getCompletion,
  getTotalXP,
  getTrainerLevel,
  getAchievements,
  isUnlocked,
} from '@/services/achievement.service'
import { useProtocol } from '@/composables/useProtocol'
import { settings, toggleCursor } from '@/services/settings.service'

const { protocol } = useProtocol()
const level = getTrainerLevel()
const xp = getTotalXP()
const completion = getCompletion()

const unlocked = getAchievements().filter((a) => isUnlocked(a.id)).length
const total = getAchievements().length

const rank = computed(() => {
  if (level >= 12) return 'Pokémon Master'
  if (level >= 9) return 'Champion'
  if (level >= 6) return 'Elite Trainer'
  if (level >= 3) return 'Researcher'
  return 'Rookie Trainer'
})
</script>

<template>
  <section
    class="relative overflow-hidden rounded-3xl border border-cyan-500/30 bg-slate-900/70 p-8 backdrop-blur-xl"
  >
    <div
      class="pointer-events-none absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top,#22d3ee,transparent_70%)]"
    />

    <div class="space-y-6">
      <div>
        <p class="text-xs uppercase tracking-[0.35em] text-cyan-300">Trainer License</p>

        <h1 class="mt-3 text-5xl font-black">Lv. {{ level }}</h1>

        <p class="mt-2 text-cyan-300">
          {{ rank }}
        </p>
      </div>
      <div class="mt-6 flex flex-wrap gap-3 text-sm">
        <button
          type="button"
          @click="protocol"
          class="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 transition hover:border-cyan-300 hover:bg-cyan-500/20"
        >
          License #{{ level.toString().padStart(4, '0') }}
        </button>

        <div class="rounded-full border border-slate-700 bg-slate-900 px-4 py-2">
          National Pokédex
        </div>
        <div class="rounded-full border border-slate-700 bg-slate-900 px-4 py-2">千</div>
        <button
          v-if="settings.customCursorUnlocked"
          type="button"
          @click="toggleCursor"
          class="rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-sm transition hover:bg-amber-500/20"
        >
          {{ settings.customCursorEnabled ? 'Disable' : 'Enable' }} Rotom Cursor
        </button>
      </div>

      <div>
        <div class="flex justify-between text-sm">
          <span> {{ xp }} XP </span>

          <span>{{ completion }}%</span>
        </div>

        <div class="mt-3 h-3 rounded-full bg-slate-800">
          <div
            class="h-full rounded-full bg-cyan-400 transition-all duration-1000"
            :style="{ width: `${completion}%` }"
          />
        </div>
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div class="rounded-xl bg-slate-900/60 p-4">
          <p class="text-xs text-slate-400">Unlocked</p>

          <p class="mt-1 text-3xl font-bold">
            {{ unlocked }}
            <span class="text-lg text-slate-500">/ {{ total }}</span>
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
