import { ref } from 'vue'
import type { AssistantMascot } from '@/models/mascot.model'

const mascot = ref<AssistantMascot>()
const visible = ref(false)

const queue: AssistantMascot[] = []
let timeoutId: number | undefined
let isShowing = false

function processQueue() {
  if (isShowing) return

  const next = queue.shift()
  if (!next) return

  isShowing = true
  mascot.value = next
  visible.value = true

  // Hold the mascot on screen for its specified duration
  timeoutId = window.setTimeout(() => {
    visible.value = false

    // Wait for the exit animation (250ms) before loading the next item
    window.setTimeout(() => {
      isShowing = false
      processQueue()
    }, 250)
  }, next.duration ?? 1000)
}

function showAssistant(message: AssistantMascot) {
  queue.push(message)
  processQueue()
}

function clearQueue() {
  queue.length = 0
  isShowing = false
  visible.value = false
  if (timeoutId) {
    window.clearTimeout(timeoutId)
    timeoutId = undefined
  }
}

export function useAssistant() {
  return {
    mascot,
    visible,
    showAssistant,
    clearQueue,
  }
}
