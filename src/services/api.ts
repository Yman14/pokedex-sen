const BASE_URL = 'https://pokeapi.co/api/v2'

export interface ApiError {
  status: number
  message: string
}

export async function apiFetch<T>(endpoint: string): Promise<T> {
  const url = endpoint.startsWith('http') ? endpoint : `${BASE_URL}${endpoint}`

  const response = await fetch(url)

  if (!response.ok) {
    throw {
      status: response.status,
      message: response.statusText,
    }
  }
  // if (!response.ok) {
  //   throw new Error(`Error fetching API: ${response.status}`)
  // }

  return response.json() as Promise<T>
}

export function isApiError(error: unknown): error is ApiError {
  return (
    typeof error === 'object' &&
    error !== null &&
    'status' in error &&
    typeof (error as any).status === 'number'
  )
}
