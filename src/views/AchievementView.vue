<script setup lang="ts">
import { computed } from 'vue'
import TrainerCard from '@/components/achievement/TrainerCard.vue'
import { getAchievements } from '@/services/achievement.service'
import AchievementCategory from '@/components/achievement/AchievementCategory.vue'

const achievements = getAchievements()
const discovery = computed(() => achievements.filter((a) => a.category === 'discovery'))

const explorer = computed(() => achievements.filter((a) => a.category === 'explorer'))

const collector = computed(() => achievements.filter((a) => a.category === 'collector'))

const researcher = computed(() => achievements.filter((a) => a.category === 'researcher'))

const traveler = computed(() => achievements.filter((a) => a.category === 'traveler'))

const completionist = computed(() => achievements.filter((a) => a.category === 'completionist'))

// const discovery = computed(() =>
//   achievements.filter(
//     (a) => a.category === 'discovery' && (isUnlocked(a.id) || getAchievementProgress(a.id) > 0),
//   ),
// )
</script>

<template>
  <section class="mx-auto max-w-7xl space-y-10 p-8">
    <TrainerCard />
    <AchievementCategory
      v-if="discovery.length"
      title="Hidden Discoveries"
      :achievements="discovery"
    />
    <AchievementCategory title="Explorer" :achievements="explorer" />
    <AchievementCategory title="Collector" :achievements="collector" />
    <AchievementCategory title="Researcher" :achievements="researcher" />
    <AchievementCategory title="Traveler" :achievements="traveler" />
    <AchievementCategory title="Completionist" :achievements="completionist" />
  </section>
</template>
