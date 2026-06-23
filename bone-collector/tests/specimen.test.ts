import { describe, it, expect } from 'vitest'
import { createRng } from '../src/core/rng.ts'
import { makeSpecimen } from '../src/core/specimen.ts'
import type { LootDraw, Clock } from '../src/core/types.ts'

const SEED = 42

const DRAW_FIXTURE: LootDraw = {
  speciesId: 'pigeon',
  flesh: false,
  completeness: 3,
}

const CLOCK_FIXTURE: Clock = {
  day: 7,
  slot: 'matin',
  season: 'printemps',
}

describe('makeSpecimen — validité du specimen produit', () => {
  it('retourne un Specimen avec les champs attendus', () => {
    const rng = createRng(SEED)
    const s = makeSpecimen(DRAW_FIXTURE, CLOCK_FIXTURE, rng)

    expect(s.stage).toBe('raw')
    expect(s.quality).toBeNull()
    expect(s.stageStartDay).toBe(CLOCK_FIXTURE.day)
    expect(s.flesh).toBe(DRAW_FIXTURE.flesh)
    expect(s.completeness).toBe(DRAW_FIXTURE.completeness)
    expect(s.speciesId).toBe(DRAW_FIXTURE.speciesId)
    expect(s.isChimera).toBe(false)
    expect(s.id).toMatch(/^sp_[a-z0-9]+$/)
  })

  it('reprend flesh et completeness du draw', () => {
    const draw: LootDraw = { speciesId: 'renard', flesh: true, completeness: 5 }
    const rng = createRng(SEED)
    const s = makeSpecimen(draw, CLOCK_FIXTURE, rng)
    expect(s.flesh).toBe(true)
    expect(s.completeness).toBe(5)
    expect(s.speciesId).toBe('renard')
  })
})

describe('makeSpecimen — unicité des ids', () => {
  it('100 appels successifs avec le même rng produisent 100 ids distincts', () => {
    const rng = createRng(SEED)
    const ids = new Set<string>()
    for (let i = 0; i < 100; i++) {
      const s = makeSpecimen(DRAW_FIXTURE, CLOCK_FIXTURE, rng)
      ids.add(s.id)
    }
    expect(ids.size).toBe(100)
  })
})

describe('makeSpecimen — déterminisme', () => {
  it('deux rng avec le même seed produisent les mêmes ids dans le même ordre', () => {
    const rngA = createRng(SEED)
    const rngB = createRng(SEED)
    for (let i = 0; i < 50; i++) {
      const sA = makeSpecimen(DRAW_FIXTURE, CLOCK_FIXTURE, rngA)
      const sB = makeSpecimen(DRAW_FIXTURE, CLOCK_FIXTURE, rngB)
      expect(sA.id).toBe(sB.id)
    }
  })
})
