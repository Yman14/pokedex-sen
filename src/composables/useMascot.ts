import { computed, ref } from 'vue'

import { HERO_MASCOTS } from '@/constants/mascot'
import {
  getHeroMascot,
  getRandomHeroMascot,
} from '@/services/mascot.service'

const mascot = ref(getRandomHeroMascot())

const currentIndex = ref(
  HERO_MASCOTS.findIndex((m) => m.name === mascot.value.name),
)

function selectMascot(index: number) {
  mascot.value = getHeroMascot(index)
  currentIndex.value = index
}

export function useMascot() {
  return {
    mascot,
    currentIndex,
    heroMascots: HERO_MASCOTS,
    selectMascot,
  }
}