import type { AssistantMascot } from '@/models/mascot.model'

export const ASSISTANT_MESSAGES = {
  loading: {
    name: 'rotom',
    title: 'Scanning...',
    subtitle: 'Searching the Pokédex.',
    aura: 'steel',
  },

  search: {
    name: 'porygon-z',
    title: 'Search Complete',
    subtitle: 'Pokémon located.',
    aura: 'steel',
  },

  favorite: {
    name: 'pikachu',
    title: 'Added to Favorites',
    subtitle: 'This Pokémon has been bookmarked.',
    aura: 'nature',
  },

  unfavorite: {
    name: 'eevee',
    title: 'Removed',
    subtitle: 'Pokémon removed from Favorites.',
    aura: 'nature',
  },

  error: {
    name: 'rotom',
    title: 'Transmission Lost',
    subtitle: 'Unable to reach the Pokédex.',
    aura: 'steel',
  },
} satisfies Record<string, AssistantMascot>
