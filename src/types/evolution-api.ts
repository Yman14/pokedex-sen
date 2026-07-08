export interface PokemonSpeciesResponse {
  evolution_chain: {
    url: string
  }
}

export interface EvolutionChainResponse {
  chain: EvolutionNode
}

export interface EvolutionNode {
  species: {
    name: string
    url: string
  }

  evolves_to: EvolutionNode[]
}
