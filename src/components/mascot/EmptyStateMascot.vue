<script setup lang="ts">
import MascotCard from './MascotCard.vue'

import type { EmptyMascot } from '@/models/mascot.model'

defineProps<{
  mascot: EmptyMascot
}>()

defineEmits<{
  clear: []
}>()
</script>

<template>
  <MascotCard
    :name="mascot.name"
    :title="mascot.title"
    :subtitle="mascot.subtitle"
    :button="mascot.button"
    @action="$emit('clear')"
  />
</template>