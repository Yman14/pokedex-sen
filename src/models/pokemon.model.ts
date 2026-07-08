export interface PokemonListItem {
  name: string
  url: string
}

export interface PokemonListResponse {
  count: number
  next: string | null
  previous: string | null
  results: PokemonListItem[]
}

export interface PokemonDetail {
  id: number
  name: string
  image: string

  height: number
  weight: number

  types: PokemonType[]
  abilities: PokemonAbility[]
  stats: PokemonStat[]
}

export interface PokemonType {
  name: string
}

export interface PokemonAbility {
  name: string
}

export interface PokemonStat {
  name: string
  value: number
}
