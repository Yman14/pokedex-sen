import { apiFetch } from './api'
import type { PokemonListResponse } from '@/models/pokemon.model'
import type { PokemonApiResponse } from '@/types/pokemon-api'

export function getPokemonList(limit = 20, offset = 0) {
  return apiFetch<PokemonListResponse>(`/pokemon?limit=${limit}&offset=${offset}`)
}

export function getPokemonDetail(id: number | string) {
  return apiFetch<PokemonApiResponse>(`/pokemon/${id}`)
}
