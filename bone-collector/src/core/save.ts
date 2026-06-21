import type { SaveState } from './types'
import { createClock } from './clock'

export const SAVE_KEY = 'bonecollector:save'
export const CURRENT_VERSION = 1

/** Construit un état de départ cohérent et VIDE (version courante). */
export function createInitialState(rngSeed: number): SaveState {
  return {
    version: CURRENT_VERSION,
    clock: createClock(),
    specimens: [],
    unlockedBiomes: [],       // sera peuplé au JALON 1 (données dans data/)
    unlockedSlots: ['matin'], // autorisation de départ : le matin
    stationCapacity: { soaking: 1, drying: 1, whitening: 1 },
    shelves: [],
    collectionIndex: {},
    completedQuests: [],
    odor: {},
    rngSeed,
  }
}

/** Persiste l'état dans localStorage (JSON). */
export function saveState(state: SaveState): void {
  localStorage.setItem(SAVE_KEY, JSON.stringify(state))
}

/**
 * Charge l'état depuis localStorage.
 * Renvoie null si rien n'est stocké ou si le contenu est illisible/corrompu.
 * Applique les migrations vers la version courante.
 */
export function loadState(): SaveState | null {
  const raw = localStorage.getItem(SAVE_KEY)
  if (raw === null) return null
  try {
    const parsed: unknown = JSON.parse(raw)
    return migrate(parsed)
  } catch {
    return null // JSON corrompu -> pas de save exploitable
  }
}

/**
 * Squelette de migration versionnée (TECH_SPEC §6).
 * Pour l'instant une seule version : on valide la forme minimale et la version.
 * Quand le schéma évoluera, ajouter ici les transformations v(n) -> v(n+1).
 */
export function migrate(raw: unknown): SaveState | null {
  if (typeof raw !== 'object' || raw === null) return null
  const obj = raw as Partial<SaveState>
  if (obj.version !== CURRENT_VERSION) {
    // Pas encore de migration définie : version inconnue -> on refuse plutôt que corrompre.
    return null
  }
  return obj as SaveState
}
