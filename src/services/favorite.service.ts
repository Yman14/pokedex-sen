import { ref } from 'vue'

const STORAGE_KEY = 'favorite-pokemon'

function loadFavorites(): number[] {
  const favorites = localStorage.getItem(STORAGE_KEY)

  if (!favorites) {
    return []
  }

  return JSON.parse(favorites)
}

const favoriteIds = ref<number[]>(loadFavorites())

function saveFavorites() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds.value))
}

export function useFavoriteIds() {
  return favoriteIds
}

export function isFavorite(id: number): boolean {
  return favoriteIds.value.includes(id)
}

export function toggleFavorite(id: number): void {
  if (isFavorite(id)) {
    favoriteIds.value = favoriteIds.value.filter((favoriteId) => favoriteId !== id)
  } else {
    favoriteIds.value.push(id)
  }

  saveFavorites()
}
