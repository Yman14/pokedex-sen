import { HERO_MASCOTS } from '@/constants/mascot'
import type { Mascot } from '@/models/mascot.model'

export function getRandomHeroMascot(): Mascot {
  const index = Math.floor(Math.random() * HERO_MASCOTS.length)

  return HERO_MASCOTS[index] as Mascot
}

export function getHeroMascot(index: number): Mascot {
  return HERO_MASCOTS[index] as Mascot
}