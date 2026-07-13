import type { Mascot } from '@/models/mascot.model'

const STATS = [
  '1025 Species',
  'Instant Search',
  'Evolution Chains',
  'Alternate Forms',
  'Favorites',
  'Infinite Scroll',
  'Mascot System',
  'Hero',
  'Achievement System',
  'Easter Egg',
]
const TITLE = 'Pokédex 千'
const SUBTITLE = 'Discover every Pokémon.'

export const HERO_MASCOTS: Mascot[] = [
  {
    name: 'rayquaza-mega',
    title: TITLE,
    subtitle: SUBTITLE,

    badge: 'Sky Guardian',
    stats: STATS,
    aura: 'dragon',
  },

  {
    name: 'corviknight-gmax',
    title: TITLE,
    subtitle: SUBTITLE,

    badge: 'Steel Sentinel',
    stats: STATS,
    aura: 'steel',
  },

  {
    name: 'butterfree-gmax',
    title: TITLE,
    subtitle: SUBTITLE,

    badge: 'Nature Spirit',
    stats: STATS,
    aura: 'nature',
  },
]
