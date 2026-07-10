import type { PokemonApiResponse } from '@/types/pokemon-api'
import type { PokemonSummary } from '@/models/pokemon-summary.model'

export function mapPokemonSummary(response: PokemonApiResponse): PokemonSummary {
  return {
    id: response.id,
    name: response.name,

    types: response.types.map((type) => ({
      name: type.type.name,
    })),
  }
}
