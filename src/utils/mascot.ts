import { HERO_MASCOTS } from '@/constants/mascot/hero'
import { getPokemonGifByName } from '@/utils/pokemon'

const cache = new Map<string, string>()

export function preloadMascots() {
  HERO_MASCOTS.forEach((mascot) => {
    cache.set(mascot.name, getPokemonGifByName(mascot.name))
  })
}

export function getCachedMascotGif(name: string): string {
  const cached = cache.get(name)

  if (cached) {
    return cached
  }

  const url = getPokemonGifByName(name)

  cache.set(name, url)

  return url
}