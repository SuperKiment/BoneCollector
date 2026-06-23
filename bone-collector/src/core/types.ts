export type Quality = 'rate' | 'jaune' | 'propre' | 'parfait'

export type TreatmentStage =
  | 'raw'
  | 'defleshing'
  | 'drying'
  | 'degreasing'
  | 'whitening'
  | 'done'

export interface Specimen {
  id: string
  speciesId: string
  completeness: 1 | 2 | 3 | 4 | 5
  quality: Quality | null
  stage: TreatmentStage
  stageStartDay: number
  flesh: boolean
  isChimera: boolean
  chimeraName?: string
  chimeraParents?: [string, string]
}

export type Rarity = 'commun' | 'rare' | 'tres_rare' | 'pourquoi_ici'

export interface Species {
  id: string
  displayName: string
  rarity: Rarity
  fantastical: boolean
}

export type Slot = 'matin' | 'midi' | 'soir'

export type Season = 'printemps' | 'ete' | 'automne' | 'hiver'

export interface Clock {
  day: number
  slot: Slot
  season: Season
}

export interface Biome {
  id: string
  displayName: string
}

export interface Zone {
  id: string
  displayName: string
  biomeId: string
}

export interface LootEntry {
  speciesId: string
  biomeId: string
  zoneId: string
  season: Season
  weight: number
  freshChance: number
  // Distribution de complétude : index 0→complétude 1, …, index 4→complétude 5
  completenessWeights: readonly [number, number, number, number, number]
}

// Résultat pur de resolveLoot
export interface LootDraw {
  speciesId: string
  flesh: boolean
  completeness: 1 | 2 | 3 | 4 | 5
}

// Minimal pour l'instant — s'enrichira au JALON 3 (étagères/placement).
export interface ShelfState {
  id: string
}

export interface SaveState {
  version: number
  clock: Clock
  specimens: Specimen[]
  unlockedBiomes: string[]
  unlockedSlots: Slot[]
  stationCapacity: { soaking: number; drying: number; whitening: number }
  shelves: ShelfState[]
  collectionIndex: Record<string, Quality[]>
  completedQuests: string[]
  odor: Record<string, number>
  rngSeed: number
}
