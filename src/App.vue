<script setup lang="ts">
import AppLayout from '@/components/layout/AppLayout.vue'
import { RouterView } from 'vue-router'
import { preloadMascots } from '@/utils/mascot'
preloadMascots()
</script>

<template>
  <AppLayout>
    <RouterView />
  </AppLayout>
</template>

<style scoped></style>
