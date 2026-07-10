export interface PokemonTypeSummary {
  name: string
}

export interface PokemonSummary {
  id: number
  name: string

  favorite: boolean

  types: PokemonTypeSummary[]
}
