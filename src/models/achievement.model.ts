export type AchievementCategory =
  | 'explorer'
  | 'collector'
  | 'researcher'
  | 'traveler'
  | 'discovery'
  | 'completionist'

export type AchievementRarity = 'common' | 'rare' | 'epic' | 'legendary'

export interface Achievement {
  id: string
  title: string
  description: string
  category: AchievementCategory
  rarity: AchievementRarity
  xp: number
  target: number
  icon: string
}

export interface TrainerProgress {
  viewed: number[]
  favoriteCount: number
  searches: number
  navigation: number
  discovered: string[]
  unlocked: string[]
}
