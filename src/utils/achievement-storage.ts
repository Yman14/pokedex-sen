import type { TrainerProgress } from '@/models/achievement.model'

const KEY = 'trainer-progress'

const DEFAULT_PROGRESS: TrainerProgress = {
  viewed: [],
  favoriteCount: 0,
  searches: 0,
  navigation: 0,
  discovered: [],
  unlocked: [],
}

export function loadProgress(): TrainerProgress {
  const raw = localStorage.getItem(KEY)

  if (!raw) {
    return DEFAULT_PROGRESS
  }

  return {
    ...DEFAULT_PROGRESS,
    ...JSON.parse(raw),
  }
}

export function saveProgress(progress: TrainerProgress) {
  localStorage.setItem(KEY, JSON.stringify(progress))
}
