import type { Achievement } from '@/models/achievement.model'

export const ACHIEVEMENTS: Achievement[] = [
  // ===== Explorer =====

  {
    id: 'FIRST_VIEW',
    title: 'First Encounter',
    description: 'Open your first Pokémon.',
    category: 'explorer',
    rarity: 'common',
    xp: 10,
    target: 1,
    icon: '👀',
  },

  {
    id: 'VIEW_25',
    title: 'Explorer',
    description: 'View 25 Pokémon.',
    category: 'explorer',
    rarity: 'common',
    xp: 20,
    target: 25,
    icon: '🧭',
  },

  {
    id: 'VIEW_100',
    title: 'Research Assistant',
    description: 'View 100 Pokémon.',
    category: 'explorer',
    rarity: 'rare',
    xp: 50,
    target: 100,
    icon: '📖',
  },

  {
    id: 'VIEW_ALL',
    title: 'Living Encyclopedia',
    description: 'View every Pokémon.',
    category: 'completionist',
    rarity: 'legendary',
    xp: 300,
    target: 1025,
    icon: '🏆',
  },

  // ===== Favorites =====

  {
    id: 'FIRST_FAVORITE',
    title: 'First Favorite',
    description: 'Favorite your first Pokémon.',
    category: 'collector',
    rarity: 'common',
    xp: 10,
    target: 1,
    icon: '❤️',
  },

  {
    id: 'FAVORITE_25',
    title: 'Collector',
    description: 'Favorite 25 Pokémon.',
    category: 'collector',
    rarity: 'rare',
    xp: 50,
    target: 25,
    icon: '⭐',
  },

  {
    id: 'FAVORITE_100',
    title: 'Master Collector',
    description: 'Favorite 100 Pokémon.',
    category: 'collector',
    rarity: 'epic',
    xp: 100,
    target: 100,
    icon: '🌟',
  },

  {
    id: 'LIVING_DEX',
    title: 'Living Dex',
    description: 'Favorite every Pokémon.',
    category: 'completionist',
    rarity: 'legendary',
    xp: 500,
    target: 1025,
    icon: '👑',
  },

  // ===== Search =====

  {
    id: 'FIRST_SEARCH',
    title: 'Curious Mind',
    description: 'Use Search.',
    category: 'researcher',
    rarity: 'common',
    xp: 10,
    target: 1,
    icon: '🔍',
  },

  {
    id: 'SEARCH_100',
    title: 'Researcher',
    description: 'Perform 100 searches.',
    category: 'researcher',
    rarity: 'rare',
    xp: 50,
    target: 100,
    icon: '📚',
  },

  // ===== Navigation =====

  {
    id: 'FIRST_TRAVEL',
    title: 'Traveler',
    description: 'Use Previous/Next.',
    category: 'traveler',
    rarity: 'common',
    xp: 10,
    target: 1,
    icon: '➡️',
  },

  {
    id: 'TRAVEL_100',
    title: 'World Tour',
    description: 'Navigate 100 Pokémon.',
    category: 'traveler',
    rarity: 'epic',
    xp: 100,
    target: 100,
    icon: '🌍',
  },

  // ===== Discovery =====

  {
    id: 'DISCOVERY_CHARIZARD_GMAX',
    title: 'Inferno Colossus',
    description: 'Discover Charizard-Gmax.',
    category: 'discovery',
    rarity: 'rare',
    xp: 75,
    target: 1,
    icon: 'charizard-gmax',
  },

  {
    id: 'DISCOVERY_MEOWTH_GMAX',
    title: 'Long Cat',
    description: 'Discover Meowth-Gmax.',
    category: 'discovery',
    rarity: 'rare',
    xp: 75,
    target: 1,
    icon: 'meowth-gmax',
  },

  {
    id: 'DISCOVERY_GENGAR_GMAX',
    title: 'Gateway to the Underworld',
    description: 'Discover Gengar-Gmax.',
    category: 'discovery',
    rarity: 'epic',
    xp: 120,
    target: 1,
    icon: 'gengar-gmax',
  },

  {
    id: 'DISCOVERY_MELMETAL_GMAX',
    title: 'Iron Titan',
    description: 'Discover Melmetal-Gmax.',
    category: 'discovery',
    rarity: 'legendary',
    xp: 180,
    target: 1,
    icon: 'melmetal-gmax',
  },

  {
    id: 'DISCOVERY_HOOPA_UNBOUND',
    title: 'Unbound',
    description: 'Discover Hoopa-Unbound.',
    category: 'discovery',
    rarity: 'legendary',
    xp: 220,
    target: 1,
    icon: 'hoopa-unbound',
  },

  {
    id: 'DISCOVERY_GALLADE_MEGA',
    title: 'Final Evolution',
    description: 'Discover Mega Gallade.',
    category: 'discovery',
    rarity: 'legendary',
    xp: 300,
    target: 1,
    icon: 'gallade-mega',
  },

  {
    id: 'DISCOVERY_ROTOM_PROTOCOL',
    title: 'Rotom Protocol',
    description: 'Activate the hidden Pokédex interface.',
    category: 'discovery',
    rarity: 'legendary',
    xp: 400,
    target: 1,
    icon: '⚡',
  },
]
