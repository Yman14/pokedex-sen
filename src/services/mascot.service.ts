import { HERO_MASCOTS } from '@/constants/mascot'

export function getRandomHeroMascot() {
  const index = Math.floor(Math.random() * HERO_MASCOTS.length)

  return HERO_MASCOTS[index]
}