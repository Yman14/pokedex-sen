<script setup lang="ts">
import { computed } from 'vue'
import { getTypeColor } from '@/utils/pokemon-theme'

const props = defineProps<{
  name: string
}>()

const color = computed(() => getTypeColor(props.name))
</script>

<template>
  <span
    class="rounded-full px-3 py-1 text-sm font-semibold capitalize"
    :style="{
      backgroundColor: `${color}30`,
      color,
    }"
  >
    {{ name }}
  </span>
</template>
