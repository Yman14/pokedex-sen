export interface MascotTheme {
  primary: string
  secondary: string
}

const themes: Record<string, MascotTheme> = {
  'rayquaza-mega': {
    primary: '#facc15',
    secondary: '#fde68a',
  },

  'corviknight-gmax': {
    primary: '#e11d48',
    secondary: '#fda4af',
  },

  'butterfree-gmax': {
    primary: '#22c55e',
    secondary: '#86efac',
  },
}

export function getMascotTheme(name: string): MascotTheme {
  return (
    themes[name] ?? {
      primary: '#22d3ee',
      secondary: '#67e8f9',
    }
  )
}