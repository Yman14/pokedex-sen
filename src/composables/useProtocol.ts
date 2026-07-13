import { ref } from 'vue'
import { settings, unlockCursor, toggleCursor } from '@/services/settings.service'
import { recordDiscovery } from '@/services/achievement.service'
import { useAssistant } from '@/composables/useAssistant'

const { showAssistant } = useAssistant()
const taps = ref(0)

export function useProtocol() {
  function protocol() {
    taps.value++

    if (taps.value === 3) {
      showAssistant({
        name: 'rotom',
        title: 'An unknown signal has been detected...',
        subtitle: 'Signal detected.',
        aura: 'nature',
        duration: 3000,
      })
    }

    if (taps.value === 5) {
      showAssistant({
        name: 'rotom',
        title: 'Hidden protocol almost unlocked...',
        subtitle: 'Signal detected.',
        aura: 'nature',
        duration: 3000,
      })
    }

    if (taps.value === 7) {
      showAssistant({
        name: 'rotom',
        title: 'Developer Protocol Restored',
        subtitle: 'Signal detected.',
        aura: 'nature',
        duration: 5000,
      })
    }

    if (taps.value < 7) return

    taps.value = 0

    if (!settings.value.customCursorUnlocked) {
      unlockCursor()
      recordDiscovery('rotom-protocol')
      return
    }

    toggleCursor()
  }

  return {
    protocol,
  }
}
