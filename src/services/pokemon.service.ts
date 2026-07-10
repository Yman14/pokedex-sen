import { apiFetch } from './api'
import type { PokemonListResponse } from '@/models/pokemon.model'
import type { PokemonApiResponse } from '@/types/pokemon-api'
import type { PokemonSpeciesResponse, EvolutionChainResponse } from '@/types/evolution-api'
import { mapEvolutionChain } from '@/mapper/evolution.mapper'
import type { PokemonForms } from '@/models/form.model'
import { mapPokemonForms } from '@/mapper/form.mapper'
import { getPokemonSummaries } from './pokemon-summary.service'
import type { PokemonSummary } from '@/models/pokemon-summary.model'

export function getPokemonList(limit = 1025, offset = 0) {
  return apiFetch<PokemonListResponse>(`/pokemon?limit=${limit}&offset=${offset}`)
}

export function getPokemonDetail(id: number | string) {
  return apiFetch<PokemonApiResponse>(`/pokemon/${id}`)
}

export async function getEvolutionChain(pokemonId: string): Promise<PokemonSummary[]> {
  const species = await getPokemonSpecies(pokemonId)

  const evolution = await apiFetch<EvolutionChainResponse>(species.evolution_chain.url)

  const ids = mapEvolutionChain(evolution)

  return getPokemonSummaries(ids)
}

export function getPokemonSpecies(id: number | string) {
  return apiFetch<PokemonSpeciesResponse>(`/pokemon-species/${id}`)
}

export async function getPokemonForms(pokemonId: string): Promise<PokemonForms> {
  const species = await getPokemonSpecies(pokemonId)

  const ids = mapPokemonForms(species)

  return {
    pokemon: await getPokemonSummaries(ids),
  }
}
