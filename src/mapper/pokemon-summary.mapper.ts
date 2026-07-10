import type { PokemonApiResponse } from '@/types/pokemon-api'
import type { PokemonSummary } from '@/models/pokemon-summary.model'

import { isFavorite } from '@/services/favorite.service'

export function mapPokemonSummary(response: PokemonApiResponse): PokemonSummary {
  return {
    id: response.id,
    name: response.name,

    favorite: isFavorite(response.id),

    types: response.types.map((type) => ({
      name: type.type.name,
    })),
  }
}
