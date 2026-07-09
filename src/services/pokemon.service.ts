// import { apiFetch } from './api'
// import type { PokemonListResponse } from '@/models/pokemon.model'
// import type { PokemonApiResponse } from '@/types/pokemon-api'
// import type { PokemonSpeciesResponse, EvolutionChainResponse } from '@/types/evolution-api'
// import { mapEvolutionChain } from '@/mapper/evolution.mapper'
// import type { EvolutionChain } from '@/models/evolution.model'

// export function getPokemonList(limit = 1025, offset = 0) {
//   return apiFetch<PokemonListResponse>(`/pokemon?limit=${limit}&offset=${offset}`)
// }

// export function getPokemonDetail(id: number | string) {
//   return apiFetch<PokemonApiResponse>(`/pokemon/${id}`)
// }

// export async function getEvolutionChain(pokemonId: string): Promise<EvolutionChain> {
//   const speciesResponse = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${pokemonId}`)
//   if (!speciesResponse.ok) {
//     throw new Error('Failed to fetch pokemon species.')
//   }
//   const species: PokemonSpeciesResponse = await speciesResponse.json()

//   const evolutionResponse = await fetch(species.evolution_chain.url)
//   if (!evolutionResponse.ok) {
//     throw new Error('Failed to fetch evolution chain.')
//   }
//   const evolution: EvolutionChainResponse = await evolutionResponse.json()

//   return mapEvolutionChain(evolution)
// }

import { apiFetch } from './api'
import type { PokemonListResponse } from '@/models/pokemon.model'
import type { PokemonApiResponse } from '@/types/pokemon-api'
import type { PokemonSpeciesResponse, EvolutionChainResponse } from '@/types/evolution-api'
import { mapEvolutionChain } from '@/mapper/evolution.mapper'
import type { EvolutionChain } from '@/models/evolution.model'
import type { PokemonForms } from '@/models/form.model'
import { mapPokemonForms } from '@/mapper/form.mapper'

export function getPokemonList(limit = 1025, offset = 0) {
  return apiFetch<PokemonListResponse>(`/pokemon?limit=${limit}&offset=${offset}`)
}

export function getPokemonDetail(id: number | string) {
  return apiFetch<PokemonApiResponse>(`/pokemon/${id}`)
}

export async function getEvolutionChain(pokemonId: string): Promise<EvolutionChain> {
  const species = await getPokemonSpecies(pokemonId)

  const evolution = await apiFetch<EvolutionChainResponse>(species.evolution_chain.url)

  return mapEvolutionChain(evolution)
}

export function getPokemonSpecies(id: number | string) {
  return apiFetch<PokemonSpeciesResponse>(`/pokemon-species/${id}`)
}

export async function getPokemonForms(pokemonId: string): Promise<PokemonForms> {
  const species = await getPokemonSpecies(pokemonId)

  return mapPokemonForms(species)
}
