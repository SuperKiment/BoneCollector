import type { Species } from '../core/types'

export const SPECIES: readonly Species[] = [
  {
    id: 'pigeon',
    displayName: 'Pigeon biset',
    rarity: 'commun',
    fantastical: false,
  },
  {
    id: 'renard',
    displayName: 'Renard roux',
    rarity: 'rare',
    fantastical: false,
  },
  {
    id: 'flamant',
    displayName: 'Flamant rose',
    rarity: 'pourquoi_ici',
    fantastical: false,
  },
]

export const SPECIES_BY_ID: Record<string, Species> = Object.fromEntries(
  SPECIES.map((s) => [s.id, s])
)
