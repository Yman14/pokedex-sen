export interface Mascot {
  name: string
  title: string
  subtitle: string
  badge: string
  stats: string[]
  aura: 'dragon' | 'steel' | 'nature'
}

export interface EmptyMascot {
  name: string
  title: string
  subtitle: string
  button?: string
  aura: 'dragon' | 'steel' | 'nature'
}

export interface ErrorMascot {
  name: string
  title: string
  subtitle: string
  button: string
  aura: 'dragon' | 'steel' | 'nature'
}

export interface AssistantMascot {
  name: string
  title: string
  subtitle: string
  aura: 'dragon' | 'steel' | 'nature'
  duration?: number
}

export interface AmbientMascot {
  name: string
  type: 'ground' | 'flying'
}
