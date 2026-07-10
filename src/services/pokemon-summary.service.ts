import { getPokemonDetail } from './pokemon.service'

import { mapPokemonSummary } from '@/mapper/pokemon-summary.mapper'
import type { PokemonSummary } from '@/models/pokemon-summary.model'

const cache = new Map<number, PokemonSummary>()

export async function getPokemonSummary(id: number): Promise<PokemonSummary> {
  const cached = cache.get(id)

  if (cached) {
    return cached
  }

  const response = await getPokemonDetail(id)

  const summary = mapPokemonSummary(response)

  cache.set(id, summary)

  return summary
}

export async function getPokemonSummaries(ids: number[]): Promise<PokemonSummary[]> {
  return Promise.all(ids.map(getPokemonSummary))
}
