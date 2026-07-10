import type { EvolutionChainResponse, EvolutionNode } from '@/types/evolution-api'

function extractId(url: string): number {
  return Number(url.split('/').filter(Boolean).pop())
}

function flatten(node: EvolutionNode, result: number[]) {
  result.push(extractId(node.species.url))

  node.evolves_to.forEach((child) => flatten(child, result))
}

export function mapEvolutionChain(response: EvolutionChainResponse): number[] {
  const ids: number[] = []

  flatten(response.chain, ids)

  return ids
}
