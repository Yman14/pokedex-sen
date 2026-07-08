const STORAGE_KEY = 'favorite-pokemon'

export function getFavorites(): number[] {
  const favorites = localStorage.getItem(STORAGE_KEY)

  if (!favorites) {
    return []
  }

  return JSON.parse(favorites)
}

export function isFavorite(id: number): boolean {
  return getFavorites().includes(id)
}

export function toggleFavorite(id: number): void {
  const favorites = getFavorites()

  if (favorites.includes(id)) {
    const updated = favorites.filter((favoriteId) => favoriteId !== id)

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))

    return
  }

  favorites.push(id)

  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
}
