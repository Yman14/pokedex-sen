<script setup lang="ts">
import { computed } from 'vue'

import type { Achievement } from '@/models/achievement.model'

import { getAchievementProgress, isUnlocked } from '@/services/achievement.service'

const props = defineProps<{
  achievement: Achievement
}>()

const progress = computed(() => getAchievementProgress(props.achievement.id))
const unlocked = computed(() => isUnlocked(props.achievement.id))
const percent = computed(() => Math.min(100, (progress.value / props.achievement.target) * 100))

// const rarityClass = computed(() => {
//   const classes: Record<string, string> = {
//     common: 'border-slate-700',
//     rare: 'border-cyan-500',
//     epic: 'border-fuchsia-500',
//     legendary: 'border-amber-400',
//   }
//   return classes[props.achievement.rarity] || 'border-slate-500'
// })
const rarityBorder = computed(() => {
  switch (props.achievement.rarity) {
    case 'rare':
      return 'border-cyan-500'

    case 'epic':
      return 'border-fuchsia-500'

    case 'legendary':
      return 'border-amber-400'

    default:
      return 'border-slate-700'
  }
})

const rarityGlow = computed(() => {
  switch (props.achievement.rarity) {
    case 'rare':
      return 'shadow-[0_0_20px_rgba(34,211,238,.18)]'

    case 'epic':
      return 'shadow-[0_0_28px_rgba(217,70,239,.28)]'

    case 'legendary':
      return 'shadow-[0_0_35px_rgba(251,191,36,.35)]'

    default:
      return ''
  }
})
</script>

<template>
  <article
    class="relative overflow-hidden rounded-2xl border bg-slate-900 p-6 transition-all duration-300 hover:-translate-y-1"
    :class="unlocked ? [rarityBorder, rarityGlow] : 'border-slate-800 opacity-70 grayscale'"
  >
    <div
      v-if="unlocked"
      class="absolute inset-0 opacity-10"
      :class="{
        'bg-[radial-gradient(circle,#22d3ee,transparent_70%)]': achievement.rarity === 'rare',

        'bg-[radial-gradient(circle,#d946ef,transparent_70%)]': achievement.rarity === 'epic',

        'bg-[radial-gradient(circle,#fbbf24,transparent_70%)]': achievement.rarity === 'legendary',
      }"
    />
    <div
      v-if="!unlocked"
      class="absolute inset-0 rounded-2xl bg-slate-950/30 backdrop-blur-[1px]"
    />
    <div class="flex items-start justify-between">
      <span class="text-2xl">
        {{ achievement.icon }}
      </span>

      <span v-if="unlocked" class="rounded-full bg-green-500/20 px-3 py-1 text-xs text-green-400">
        Unlocked
      </span>
    </div>

    <h3 class="mt-5 text-xl font-bold">
      {{ achievement.title }}
    </h3>

    <p class="mt-2 text-slate-400">
      {{ achievement.description }}
    </p>

    <div class="mt-6">
      <div class="mb-2 flex justify-between text-sm">
        <span>
          {{ progress }}

          /

          {{ achievement.target }}
        </span>

        <span
          :class="{
            'text-slate-400': achievement.rarity === 'common',
            'text-cyan-300': achievement.rarity === 'rare',
            'text-fuchsia-300': achievement.rarity === 'epic',
            'text-amber-300': achievement.rarity === 'legendary',
          }"
        >
          {{ achievement.xp }} XP
        </span>
      </div>

      <div class="h-2 rounded-full bg-slate-800">
        <div
          class="h-full rounded-full bg-cyan-400 transition-all duration-700"
          :style="{ width: `${percent}%` }"
        />
      </div>
    </div>
  </article>
</template>
