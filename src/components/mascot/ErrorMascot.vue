<script setup lang="ts">
import MascotCard from './MascotCard.vue'

import type { ErrorMascot } from '@/models/mascot.model'

defineProps<{
  mascot: ErrorMascot
}>()

defineEmits<{
  retry: []
}>()
</script>

<template>
  <MascotCard
    :name="mascot.name"
    :title="mascot.title"
    :subtitle="mascot.subtitle"
    :button="mascot.button"
    @action="$emit('retry')"
  />
</template>