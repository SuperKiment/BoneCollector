import { describe, it, expect } from 'vitest'
import { searchSpot } from '../src/core/search.ts'
import { createRng } from '../src/core/rng.ts'
import { createClock } from '../src/core/clock.ts'
import type { SpotState } from '../src/core/spots.ts'

const BIOME = 'ville'
const ZONE = 'abords_eglise'
const SPOT_ID = 'spot_test_1'

describe('searchSpot — déterminisme', () => {
  it('deux appels avec le même seed produisent le même spécimen', () => {
    const clock = createClock()
    const state: SpotState = {}

    const result1 = searchSpot({
      spotId: SPOT_ID,
      biomeId: BIOME,
      zoneId: ZONE,
      clock,
      rng: createRng(42),
      state,
    })

    const result2 = searchSpot({
      spotId: SPOT_ID,
      biomeId: BIOME,
      zoneId: ZONE,
      clock,
      rng: createRng(42),
      state,
    })

    expect(result1.specimen.speciesId).toBe(result2.specimen.speciesId)
    expect(result1.specimen.completeness).toBe(result2.specimen.completeness)
    expect(result1.specimen.flesh).toBe(result2.specimen.flesh)
    expect(result1.specimen.id).toBe(result2.specimen.id)
  })
})

describe('searchSpot — spécimen brut conforme', () => {
  it("le specimen retourne est a l'etat raw avec les valeurs initiales attendues", () => {
    const clock = createClock()
    const state: SpotState = {}

    const result = searchSpot({
      spotId: SPOT_ID,
      biomeId: BIOME,
      zoneId: ZONE,
      clock,
      rng: createRng(42),
      state,
    })

    expect(result.specimen.stage).toBe('raw')
    expect(result.specimen.quality).toBeNull()
    expect(result.specimen.isChimera).toBe(false)
    expect(result.specimen.stageStartDay).toBe(clock.day)
  })
})

describe('searchSpot — gestion du SpotState', () => {
  it('le state retourné marque le spot comme épuisé', () => {
    const clock = createClock()
    const state: SpotState = {}

    const result = searchSpot({
      spotId: SPOT_ID,
      biomeId: BIOME,
      zoneId: ZONE,
      clock,
      rng: createRng(42),
      state,
    })

    expect(result.state[SPOT_ID]).toBe(true)
  })

  it("l'objet state d'entrée n'est pas muté", () => {
    const clock = createClock()
    const state: SpotState = {}

    searchSpot({
      spotId: SPOT_ID,
      biomeId: BIOME,
      zoneId: ZONE,
      clock,
      rng: createRng(42),
      state,
    })

    // L'objet original ne doit pas avoir été modifié
    expect(state).toEqual({})
    expect(Object.keys(state).length).toBe(0)
  })
})
