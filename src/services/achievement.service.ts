import { ACHIEVEMENTS } from '@/constants/achievement/achievements'
import { loadProgress, saveProgress } from '@/utils/achievement-storage'
import { useAssistant } from '@/composables/useAssistant'
import type { Achievement } from '@/models/achievement.model'

const { showAssistant } = useAssistant()
const progress = loadProgress()

function unlock(id: string) {
  if (progress.unlocked.includes(id)) return

  progress.unlocked.push(id)

  saveProgress(progress)

  const achievement = ACHIEVEMENTS.find((a) => a.id === id)

  if (!achievement) return

  showAssistant({
    name: 'pikachu',

    title: 'Achievement Unlocked',

    subtitle: achievement.title,

    aura: 'nature',

    duration: 1000,
  })
}

function check(id: string, completed: boolean) {
  if (!completed) return

  unlock(id)
}

export function getTotalXP() {
  return ACHIEVEMENTS.filter((a) => progress.unlocked.includes(a.id)).reduce(
    (sum, a) => sum + a.xp,
    0,
  )
}

export function getTrainerLevel() {
  return Math.floor(getTotalXP() / 100) + 1
}

export function getCompletion() {
  return Math.round((progress.unlocked.length / ACHIEVEMENTS.length) * 100)
}

export function recordViewedPokemon(id: number) {
  if (!progress.viewed.includes(id)) {
    progress.viewed.push(id)

    saveProgress(progress)

    checkExplorer()
  }
}

export function recordDiscovery(name: string) {
  if (progress.discovered.includes(name)) return

  progress.discovered.push(name)

  saveProgress(progress)

  checkDiscovery(name)
}

export function recordFavorite() {
  progress.favoriteCount++
  saveProgress(progress)
  checkCollector()
}

export function recordSearch() {
  progress.searches++

  saveProgress(progress)

  checkResearcher()
}

export function recordNavigation() {
  progress.navigation++

  saveProgress(progress)

  checkTraveler()
}

function checkExplorer() {
  const viewed = progress.viewed.length

  check('FIRST_VIEW', viewed >= 1)

  check('VIEW_25', viewed >= 25)

  check('VIEW_100', viewed >= 100)

  check('VIEW_ALL', viewed >= 1025)
}

function checkCollector() {
  const favorites = progress.favoriteCount

  check('FIRST_FAVORITE', favorites >= 1)

  check('FAVORITE_25', favorites >= 25)

  check('FAVORITE_100', favorites >= 100)

  check('LIVING_DEX', favorites >= 1025)
}

function checkResearcher() {
  const searches = progress.searches

  check('FIRST_SEARCH', searches >= 1)

  check('SEARCH_100', searches >= 100)
}

function checkTraveler() {
  const navigation = progress.navigation

  check('FIRST_TRAVEL', navigation >= 1)

  check('TRAVEL_100', navigation >= 100)
}

const DISCOVERY_TO_ACHIEVEMENT: Record<string, string> = {
  'charizard-gmax': 'DISCOVERY_CHARIZARD_GMAX',
  'meowth-gmax': 'DISCOVERY_MEOWTH_GMAX',
  'gengar-gmax': 'DISCOVERY_GENGAR_GMAX',
  'melmetal-gmax': 'DISCOVERY_MELMETAL_GMAX',
  'hoopa-unbound': 'DISCOVERY_HOOPA_UNBOUND',
  'gallade-mega': 'DISCOVERY_GALLADE_MEGA',
  'rotom-protocol': 'DISCOVER_ROTOM_PROTOCOL',
}
const ACHIEVEMENT_TO_DISCOVERY: Record<string, string> = {
  DISCOVERY_CHARIZARD_GMAX: 'charizard-gmax',
  DISCOVERY_MEOWTH_GMAX: 'meowth-gmax',
  DISCOVERY_GENGAR_GMAX: 'gengar-gmax',
  DISCOVERY_MELMETAL_GMAX: 'melmetal-gmax',
  DISCOVERY_HOOPA_UNBOUND: 'hoopa-unbound',
  DISCOVERY_GALLADE_MEGA: 'gallade-mega',
  DISCOVER_ROTOM_PROTOCOL: 'rotom-protocol',
}

function checkDiscovery(name: string) {
  const achievement = DISCOVERY_TO_ACHIEVEMENT[name]

  if (achievement) {
    unlock(achievement)
  }
  switch (name) {
    // case 'charizard-gmax':
    //   unlock('DISCOVERY_CHARIZARD_GMAX')
    //   break

    // case 'meowth-gmax':
    //   unlock('DISCOVERY_MEOWTH_GMAX')
    //   break

    // case 'gengar-gmax':
    //   unlock('DISCOVERY_GENGAR_GMAX')
    //   break

    // case 'melmetal-gmax':
    //   unlock('DISCOVERY_MELMETAL_GMAX')
    //   break

    // case 'hoopa-unbound':
    //   unlock('DISCOVERY_HOOPA_UNBOUND')
    //   break

    // case 'gallade-mega':
    //   unlock('DISCOVERY_GALLADE_MEGA')
    //   break

    case 'rotom-protocol':
      unlock('DISCOVER_ROTOM_PROTOCOL')
      break
  }
}

export function getAchievements(): Achievement[] {
  return ACHIEVEMENTS
}

export function isUnlocked(id: string) {
  return progress.unlocked.includes(id)
}

export function getAchievementProgress(id: string): number {
  const discovery = ACHIEVEMENT_TO_DISCOVERY[id]

  if (discovery) {
    return progress.discovered.includes(discovery) ? 1 : 0
  }
  switch (id) {
    case 'FIRST_VIEW':
    case 'VIEW_25':
    case 'VIEW_100':
    case 'VIEW_ALL':
      return progress.viewed.length

    case 'FIRST_FAVORITE':
    case 'FAVORITE_25':
    case 'FAVORITE_100':
    case 'LIVING_DEX':
      return progress.favoriteCount

    case 'FIRST_SEARCH':
    case 'SEARCH_100':
      return progress.searches

    case 'FIRST_TRAVEL':
    case 'TRAVEL_100':
      return progress.navigation

    default:
      return 0
  }
}
