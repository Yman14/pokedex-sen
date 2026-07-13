<script setup lang="ts">
import type { Achievement } from '@/models/achievement.model'
import AchievementCard from './AchievementCard.vue'

defineProps<{
  title: string
  achievements: Achievement[]
}>()
</script>

<template>
  <section class="space-y-6">
    <div class="flex items-center gap-4">
      <div class="h-px flex-1 bg-slate-700" />

      <h2 class="text-xl font-bold uppercase tracking-[0.25em] text-cyan-300">
        {{ title }}
      </h2>

      <div class="h-px flex-1 bg-slate-700" />
    </div>

    <div class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      <AchievementCard
        v-for="achievement in achievements"
        :key="achievement.id"
        :achievement="achievement"
      />
    </div>
  </section>
</template>
