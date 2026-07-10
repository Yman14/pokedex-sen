import type { PokemonSpeciesResponse } from '@/types/evolution-api'

function extractId(url: string): number {
  return Number(url.split('/').filter(Boolean).pop())
}

export function mapPokemonForms(response: PokemonSpeciesResponse): number[] {
  return response.varieties.map((variety) => extractId(variety.pokemon.url))
}
