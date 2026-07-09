const BASE_URL = 'https://pokeapi.co/api/v2'

export async function apiFetch<T>(endpoint: string): Promise<T> {
  const url = endpoint.startsWith('http') ? endpoint : `${BASE_URL}${endpoint}`

  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(`Error fetching API: ${response.status}`)
  }

  return response.json() as Promise<T>
}
