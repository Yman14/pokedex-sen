import type { PokemonForms } from '@/models/form.model'
import type { PokemonSpeciesResponse } from '@/types/evolution-api'

function extractId(url: string): number {
  return Number(url.split('/').filter(Boolean).pop())
}

export function mapPokemonForms(response: PokemonSpeciesResponse): PokemonForms {
  return {
    pokemon: response.varieties.map((variety) => ({
      id: extractId(variety.pokemon.url),
      name: variety.pokemon.name,
      isDefault: variety.is_default,
    })),
  }
}
