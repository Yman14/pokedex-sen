import { ref, watch } from 'vue'

export const settings = ref({
  customCursorEnabled: false,
  customCursorUnlocked: false,
})

const saved = localStorage.getItem('settings')

if (saved) {
  settings.value = JSON.parse(saved)
}

watch(
  settings,
  () => {
    localStorage.setItem('settings', JSON.stringify(settings.value))
  },
  { deep: true },
)

export function toggleCursor() {
  if (!settings.value.customCursorUnlocked) return

  settings.value.customCursorEnabled = !settings.value.customCursorEnabled
}

export function unlockCursor() {
  settings.value.customCursorUnlocked = true
  settings.value.customCursorEnabled = true
}
