export interface EvolutionPokemon {
  id: number
  name: string
}

export interface EvolutionChain {
  pokemon: EvolutionPokemon[]
}
