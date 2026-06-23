import { describe, it, expect } from 'vitest'
import {
  spotsForZone,
  isSearchable,
  markSearched,
  nearestSearchableSpot,
} from '../src/core/spots.ts'
import type { SpotState } from '../src/core/spots.ts'
import type { SpotDef } from '../src/data/spots.ts'
import type { Vec2 } from '../src/core/bounds.ts'

// SpotDef locaux pour contrôler distances — indépendant de data/spots.ts.
const ZONE_A: SpotDef[] = [
  { id: 'a', zoneId: 'zone_a', x: 100, y: 100 },
  { id: 'b', zoneId: 'zone_a', x: 200, y: 100 },
]
const ZONE_B: SpotDef[] = [{ id: 'c', zoneId: 'zone_b', x: 0, y: 0 }]
const MIXED: SpotDef[] = [...ZONE_A, ...ZONE_B]
const EMPTY: SpotState = {}

describe('spotsForZone', () => {
  it('filtre par zoneId', () => {
    const r = spotsForZone(MIXED, 'zone_a')
    expect(r.map(s => s.id)).toEqual(['a', 'b'])
  })
  it('exclut les autres zones', () => {
    expect(spotsForZone(MIXED, 'zone_b').map(s => s.id)).toEqual(['c'])
  })
  it('zone inconnue → vide', () => {
    expect(spotsForZone(MIXED, 'zone_x')).toEqual([])
  })
})

describe('isSearchable', () => {
  it('disponible si non marqué', () => {
    expect(isSearchable(EMPTY, 'a')).toBe(true)
  })
  it('épuisé si marqué true', () => {
    expect(isSearchable({ a: true }, 'a')).toBe(false)
  })
})

describe('markSearched', () => {
  it('retourne un nouveau state marquant le spot', () => {
    const next = markSearched(EMPTY, 'a')
    expect(next.a).toBe(true)
  })
  it('ne mute pas l’objet d’entrée', () => {
    const state: SpotState = {}
    markSearched(state, 'a')
    expect(state).toEqual({})
  })
  it('idempotent côté résultat', () => {
    const once = markSearched(EMPTY, 'a')
    const twice = markSearched(once, 'a')
    expect(twice).toEqual({ a: true })
  })
})

describe('nearestSearchableSpot', () => {
  const pos: Vec2 = { x: 110, y: 100 } // à 10 de a, 90 de b

  it('retourne un spot à portée', () => {
    expect(nearestSearchableSpot(pos, ZONE_A, EMPTY, 50)?.id).toBe('a')
  })
  it('null si tous hors portée', () => {
    expect(nearestSearchableSpot(pos, ZONE_A, EMPTY, 5)).toBeNull()
  })
  it('choisit le plus proche entre deux candidats', () => {
    // portée large : a (dist 10) et b (dist 90) tous deux à portée
    expect(nearestSearchableSpot(pos, ZONE_A, EMPTY, 200)?.id).toBe('a')
  })
  it('égalité de distance → plus petit id', () => {
    const eq: SpotDef[] = [
      { id: 'z', zoneId: 'z', x: 0, y: 0 },
      { id: 'a', zoneId: 'z', x: 0, y: 0 },
    ]
    expect(nearestSearchableSpot({ x: 0, y: 0 }, eq, EMPTY, 10)?.id).toBe('a')
  })
  it('exclut un spot épuisé', () => {
    const state = markSearched(EMPTY, 'a')
    // a épuisé → b (dist 90) si à portée, sinon null
    expect(nearestSearchableSpot(pos, ZONE_A, state, 200)?.id).toBe('b')
    expect(nearestSearchableSpot(pos, ZONE_A, state, 50)).toBeNull()
  })
  it('bornes exactes : distance == reach inclus', () => {
    const one: SpotDef[] = [{ id: 'a', zoneId: 'z', x: 50, y: 0 }]
    expect(nearestSearchableSpot({ x: 0, y: 0 }, one, EMPTY, 50)?.id).toBe('a')
  })
})
