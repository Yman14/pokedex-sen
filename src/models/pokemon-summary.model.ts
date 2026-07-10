export interface PokemonTypeSummary {
  name: string
}

export interface PokemonSummary {
  id: number
  name: string
  types: PokemonTypeSummary[]
}
