import { ref } from 'vue'

import { getRandomHeroMascot } from '@/services/mascot.service'

const mascot = ref(getRandomHeroMascot())

export function useMascot() {
  return {
    mascot,
  }
}