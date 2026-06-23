import { describe, it, expect } from 'vitest'
import { createRng } from '../src/core/rng.ts'
import { resolveLoot } from '../src/core/rarity.ts'
import { LOOT_TABLE } from '../src/data/lootTables.ts'
import type { Season } from '../src/core/types.ts'

const BIOME = 'ville'
const ZONE = 'abords_eglise'
const SAISON: Season = 'printemps'
const SEED = 42

// Poids attendus pour la saison testée
function poidsAttendus(saison: Season): Record<string, number> {
  const candidats = LOOT_TABLE.filter(
    e => e.biomeId === BIOME && e.zoneId === ZONE && e.season === saison
  )
  const total = candidats.reduce((s, e) => s + e.weight, 0)
  const result: Record<string, number> = {}
  for (const e of candidats) {
    result[e.speciesId] = (result[e.speciesId] ?? 0) + e.weight / total
  }
  return result
}

describe('resolveLoot — déterminisme', () => {
  it('deux rng avec le même seed produisent la même suite de résultats', () => {
    const a = createRng(SEED)
    const b = createRng(SEED)
    for (let i = 0; i < 100; i++) {
      const da = resolveLoot({ biomeId: BIOME, zoneId: ZONE, season: SAISON, rng: a })
      const db = resolveLoot({ biomeId: BIOME, zoneId: ZONE, season: SAISON, rng: b })
      expect(da).toEqual(db)
    }
  })
})

describe('resolveLoot — distribution des poids', () => {
  it('fréquences observées ≈ poids normalisés (tolérance ±0.03)', () => {
    const N = 50_000
    const rng = createRng(SEED)
    const compteurs: Record<string, number> = {}

    for (let i = 0; i < N; i++) {
      const d = resolveLoot({ biomeId: BIOME, zoneId: ZONE, season: SAISON, rng })
      compteurs[d.speciesId] = (compteurs[d.speciesId] ?? 0) + 1
    }

    const attendu = poidsAttendus(SAISON)
    for (const [species, poids] of Object.entries(attendu)) {
      const freq = (compteurs[species] ?? 0) / N
      expect(Math.abs(freq - poids)).toBeLessThanOrEqual(0.03)
    }
  })
})

describe('resolveLoot — corrélation chair/complétude', () => {
  it('flesh===true implique toujours completeness===5', () => {
    const N = 20_000
    const rng = createRng(SEED + 1)
    for (let i = 0; i < N; i++) {
      const d = resolveLoot({ biomeId: BIOME, zoneId: ZONE, season: SAISON, rng })
      if (d.flesh) {
        expect(d.completeness).toBe(5)
      }
    }
  })

  it('flesh===false → completeness ∈ {1,2,3,4,5}, aucun cas incohérent', () => {
    const N = 20_000
    const rng = createRng(SEED + 2)
    const valeursSeen = new Set<number>()
    for (let i = 0; i < N; i++) {
      const d = resolveLoot({ biomeId: BIOME, zoneId: ZONE, season: SAISON, rng })
      if (!d.flesh) {
        expect([1, 2, 3, 4, 5]).toContain(d.completeness)
        valeursSeen.add(d.completeness)
      }
    }
    // Toutes les valeurs de complétude doivent apparaître sur 20k tirages
    expect(valeursSeen.size).toBe(5)
  })
})

describe('resolveLoot — cas flamant (pourquoi_ici)', () => {
  it('flamant peut sortir (seed itéré si nécessaire)', () => {
    let found = false
    // On teste plusieurs seeds / tirages pour trouver au moins un flamant
    for (let seed = 0; seed < 200 && !found; seed++) {
      const rng = createRng(seed)
      for (let i = 0; i < 500 && !found; i++) {
        const d = resolveLoot({ biomeId: BIOME, zoneId: ZONE, season: SAISON, rng })
        if (d.speciesId === 'flamant') found = true
      }
    }
    expect(found).toBe(true)
  })

  it('flamant reste marginal sur grand échantillon (fréquence < 0.05)', () => {
    const N = 50_000
    const rng = createRng(SEED)
    let compteur = 0
    for (let i = 0; i < N; i++) {
      const d = resolveLoot({ biomeId: BIOME, zoneId: ZONE, season: SAISON, rng })
      if (d.speciesId === 'flamant') compteur++
    }
    const freq = compteur / N
    expect(freq).toBeLessThan(0.05)
  })
})

describe('resolveLoot — cas limite', () => {
  it('lève une erreur si aucun candidat trouvé', () => {
    const rng = createRng(1)
    expect(() =>
      resolveLoot({ biomeId: 'biome_inexistant', zoneId: 'zone_inexistante', season: 'ete', rng })
    ).toThrow()
  })
})
