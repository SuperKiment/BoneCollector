/**
 * Module RNG seedé déterministe — SEULE source d'aléa autorisée dans le projet.
 * Algorithme : mulberry32 (rapide, sans dépendance externe).
 * NE PAS utiliser Math.random() ailleurs dans le code.
 */

export interface Rng {
  /** Flottant dans [0, 1). */
  next(): number
  /** Entier dans [minInclusive, maxExclusive). */
  nextInt(minInclusive: number, maxExclusive: number): number
  /** Élément aléatoire d'un tableau non vide. */
  pick<T>(items: readonly T[]): T
  /** Tirage pondéré. Les poids doivent être > 0. */
  weightedPick<T>(entries: readonly { value: T; weight: number }[]): T
}

/**
 * Crée un générateur déterministe initialisé avec `seed`.
 * Deux appels avec le même seed produisent exactement la même séquence.
 */
export function createRng(seed: number): Rng {
  // L'état est encapsulé dans la closure — pas d'exposition externe.
  let state = seed >>> 0

  // Cœur mulberry32 : produit un flottant dans [0, 1).
  const next = (): number => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }

  // Entier dans [minInclusive, maxExclusive).
  const nextInt = (minInclusive: number, maxExclusive: number): number => {
    if (maxExclusive <= minInclusive) {
      throw new Error(
        `nextInt : maxExclusive (${maxExclusive}) doit être > minInclusive (${minInclusive})`
      )
    }
    return minInclusive + Math.floor(next() * (maxExclusive - minInclusive))
  }

  // Élément aléatoire d'un tableau non vide.
  const pick = <T>(items: readonly T[]): T => {
    if (items.length === 0) {
      throw new Error('pick : le tableau est vide')
    }
    return items[nextInt(0, items.length)]
  }

  // Tirage pondéré par accumulation des poids.
  const weightedPick = <T>(entries: readonly { value: T; weight: number }[]): T => {
    if (entries.length === 0) {
      throw new Error('weightedPick : le tableau est vide')
    }
    const totalWeight = entries.reduce((sum, e) => sum + e.weight, 0)
    if (totalWeight <= 0) {
      throw new Error(`weightedPick : la somme des poids doit être > 0 (reçu ${totalWeight})`)
    }
    const threshold = next() * totalWeight
    let cumulative = 0
    for (const entry of entries) {
      cumulative += entry.weight
      if (threshold < cumulative) {
        return entry.value
      }
    }
    // Sécurité numérique : retourner le dernier élément de poids positif.
    return entries[entries.length - 1].value
  }

  return { next, nextInt, pick, weightedPick }
}
