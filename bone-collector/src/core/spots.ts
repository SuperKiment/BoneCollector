// Logique pure de gestion des spots de fouille.
// Aucun import Phaser — module core pur.

import type { Vec2 } from './bounds.ts'
import type { SpotDef } from '../data/spots.ts'

// id -> true signifie que le spot a été fouillé (épuisé)
export type SpotState = Record<string, boolean>

/**
 * Retourne tous les spots appartenant à la zone donnée.
 */
export function spotsForZone(spots: readonly SpotDef[], zoneId: string): SpotDef[] {
  return spots.filter(s => s.zoneId === zoneId)
}

/**
 * Retourne true si le spot n'a pas encore été fouillé (disponible).
 */
export function isSearchable(state: SpotState, id: string): boolean {
  return !state[id]
}

/**
 * Retourne un nouveau SpotState avec le spot marqué comme fouillé.
 * Ne mute jamais l'objet d'entrée.
 */
export function markSearched(state: SpotState, id: string): SpotState {
  return { ...state, [id]: true }
}

/**
 * Parmi les spots fouillables à distance euclidienne ≤ reach de pos,
 * retourne le plus proche. En cas d'égalité exacte de distance, le plus
 * petit id (ordre lexicographique) est retourné. Aucun candidat → null.
 */
export function nearestSearchableSpot(
  pos: Vec2,
  spots: readonly SpotDef[],
  state: SpotState,
  reach: number,
): SpotDef | null {
  let best: SpotDef | null = null
  let bestDist = Infinity

  for (const spot of spots) {
    if (!isSearchable(state, spot.id)) continue

    const dx = spot.x - pos.x
    const dy = spot.y - pos.y
    const dist = Math.sqrt(dx * dx + dy * dy)

    if (dist > reach) continue

    if (
      dist < bestDist ||
      (dist === bestDist && best !== null && spot.id < best.id)
    ) {
      best = spot
      bestDist = dist
    }
  }

  return best
}
