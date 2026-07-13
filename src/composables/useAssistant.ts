import { ref } from 'vue'

import type { AssistantMascot } from '@/models/mascot.model'

const mascot = ref<AssistantMascot | null>(null)
const visible = ref(false)

let timeout: ReturnType<typeof setTimeout> | null = null

function showAssistant(message: AssistantMascot) {
  mascot.value = message
  visible.value = true

  if (timeout) {
    clearTimeout(timeout)
  }

  timeout = setTimeout(() => {
    visible.value = false
  }, message.duration ?? 3000)
}

export function useAssistant() {
  return {
    mascot,
    visible,
    showAssistant,
  }
}
