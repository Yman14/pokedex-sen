const BASE_URL = 'https://pokeapi.co/api/v2'

export async function apiFetch<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`)
  if (!response.ok) {
    throw new Error(`Error fetching API: ${response.status}`)
  }
  return response.json() as Promise<T>
}
