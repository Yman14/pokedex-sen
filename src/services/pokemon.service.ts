import { apiFetch } from './api'
import type { PokemonListResponse } from '@/types/pokemon'

export function getPokemonList(limit = 20, offset = 0) {
  return apiFetch<PokemonListResponse>(`/pokemon?limit=${limit}&offset=${offset}`)
}
