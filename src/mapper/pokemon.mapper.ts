import type { PokemonApiResponse } from '@/types/pokemon-api'
import type { PokemonDetail } from '@/models/pokemon.model'

export function mapPokemonDetail(pokemon: PokemonApiResponse): PokemonDetail {
  return {
    id: pokemon.id,

    name: pokemon.name,

    image: pokemon.sprites.other?.['official-artwork'].front_default ?? '',

    height: pokemon.height,

    weight: pokemon.weight,

    types: pokemon.types.map((type) => ({
      name: type.type.name,
    })),

    abilities: pokemon.abilities.map((ability) => ({
      name: ability.ability?.name ?? '',
    })),

    stats: pokemon.stats.map((stat) => ({
      name: stat.stat.name,
      value: stat.base_stat,
    })),
  }
}
