<script setup lang="ts">
defineProps<{
  label?: string
}>()
</script>

<template>
  <div class="flex flex-col items-center justify-center gap-2">
    <div class="pokeball-spinner"></div>

    <span class="text-[10px] font-mono uppercase tracking-widest text-slate-500 animate-pulse">
      {{ label ?? 'Loading...' }}
    </span>
  </div>
</template>

<style scoped>
.pokeball-spinner {
  width: 24px;
  height: 24px;
  background: linear-gradient(to bottom, #ef4444 45%, #1e293b 45%, #1e293b 55%, #ffffff 55%);
  border: 2px solid #1e293b;
  border-radius: 50%;
  position: relative;
  box-shadow: 0 4px 0 rgba(0, 0, 0, 0.2);
  animation: bounce-shake 0.8s infinite ease-in-out;
}

.pokeball-spinner::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 8px;
  height: 8px;
  background: white;
  border: 2px solid #1e293b;
  border-radius: 50%;
}

@keyframes bounce-shake {
  0%,
  100% {
    transform: translateY(0) scaleY(1);
  }

  40% {
    transform: translateY(-8px) scaleY(1.05);
  }

  70% {
    transform: translateY(2px) scaleY(0.95);
  }
}
</style>
