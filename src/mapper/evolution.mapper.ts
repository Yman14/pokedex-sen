import type { EvolutionChainResponse, EvolutionNode } from '@/types/evolution-api'

import type { EvolutionChain } from '@/models/evolution.model'

function extractId(url: string): number {
  return Number(url.split('/').filter(Boolean).pop())
}

function flatten(node: EvolutionNode, result: EvolutionChain['pokemon']) {
  result.push({
    id: extractId(node.species.url),
    name: node.species.name,
  })

  node.evolves_to.forEach((child) => flatten(child, result))
}

export function mapEvolutionChain(response: EvolutionChainResponse): EvolutionChain {
  const pokemon: EvolutionChain['pokemon'] = []

  flatten(response.chain, pokemon)

  return {
    pokemon,
  }
}
