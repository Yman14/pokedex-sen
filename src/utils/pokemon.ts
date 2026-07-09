export function extractPokemonId(url: string): number {
  return Number(url.split('/').filter(Boolean).pop())
}

export function getPokemonImage(id: number): string {
  return `https://cdn.jsdelivr.net/gh/PokeAPI/sprites@master/sprites/pokemon/other/official-artwork/${id}.png`
  // return `https://cdn.jsdelivr.net/gh/PokeAPI/sprites@master/sprites/pokemon/other/home/${id}.png`
}

export function getPokemonGif(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${id}.gif`
}

export function getPokemonGifByName(name: string): string {
  return `https://play.pokemonshowdown.com/sprites/ani/${name}.gif`
}
