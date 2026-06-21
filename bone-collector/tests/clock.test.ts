import { describe, it, expect } from 'vitest'
import {
  createClock,
  seasonForDay,
  advanceSlot,
  advanceDays,
} from '../src/core/clock.ts'

describe('createClock', () => {
  it('renvoie { day: 0, slot: matin, season: printemps }', () => {
    expect(createClock()).toEqual({ day: 0, slot: 'matin', season: 'printemps' })
  })
})

describe('cycle des créneaux', () => {
  it('matin → midi (même jour)', () => {
    const c = createClock()
    const next = advanceSlot(c)
    expect(next.slot).toBe('midi')
    expect(next.day).toBe(0)
  })

  it('midi → soir (même jour)', () => {
    const c = { day: 0, slot: 'midi' as const, season: 'printemps' as const }
    const next = advanceSlot(c)
    expect(next.slot).toBe('soir')
    expect(next.day).toBe(0)
  })

  it('soir → matin avec day passant de 0 à 1', () => {
    const c = { day: 0, slot: 'soir' as const, season: 'printemps' as const }
    const next = advanceSlot(c)
    expect(next.slot).toBe('matin')
    expect(next.day).toBe(1)
  })
})

describe("le jour n'incrémente QUE lors du passage soir→matin", () => {
  it('matin→midi ne change pas le jour', () => {
    const c = createClock()
    expect(advanceSlot(c).day).toBe(0)
  })

  it('midi→soir ne change pas le jour', () => {
    const c = { day: 5, slot: 'midi' as const, season: 'printemps' as const }
    expect(advanceSlot(c).day).toBe(5)
  })

  it('soir→matin incrémente le jour de 1', () => {
    const c = { day: 5, slot: 'soir' as const, season: 'printemps' as const }
    expect(advanceSlot(c).day).toBe(6)
  })
})

describe('immutabilité de advanceSlot', () => {
  it("ne modifie pas l'objet d'origine", () => {
    const c = createClock()
    const returned = advanceSlot(c)
    expect(c).toEqual({ day: 0, slot: 'matin', season: 'printemps' })
    expect(returned).not.toBe(c)
  })
})

describe('seasonForDay — rotation cyclique', () => {
  it('jour 0 → printemps', () => expect(seasonForDay(0)).toBe('printemps'))
  it('jour 27 → printemps', () => expect(seasonForDay(27)).toBe('printemps'))
  it('jour 28 → ete', () => expect(seasonForDay(28)).toBe('ete'))
  it('jour 56 → automne', () => expect(seasonForDay(56)).toBe('automne'))
  it('jour 84 → hiver', () => expect(seasonForDay(84)).toBe('hiver'))
  it('jour 112 → printemps (rotation)', () => expect(seasonForDay(112)).toBe('printemps'))
})

describe('advanceDays', () => {
  it('avance de 30 jours depuis jour 0 → day 30, saison ete, même slot', () => {
    const c = createClock()
    const result = advanceDays(c, 30)
    expect(result.day).toBe(30)
    expect(result.season).toBe('ete')
    expect(result.slot).toBe('matin')
  })

  it('avanceDays(c, 0) ne change ni day ni saison', () => {
    const c = createClock()
    const result = advanceDays(c, 0)
    expect(result.day).toBe(0)
    expect(result.season).toBe('printemps')
    expect(result.slot).toBe('matin')
  })

  it('advanceDays(c, -1) lève une Error', () => {
    const c = createClock()
    expect(() => advanceDays(c, -1)).toThrow()
  })
})

describe('cohérence — combinaisons', () => {
  it('avancer 3 créneaux depuis matin/jour0 donne matin/jour1', () => {
    let c = createClock()
    c = advanceSlot(c) // midi
    c = advanceSlot(c) // soir
    c = advanceSlot(c) // matin, jour 1
    expect(c.slot).toBe('matin')
    expect(c.day).toBe(1)
  })

  it('advanceDays de 84 jours depuis jour 0 donne saison hiver', () => {
    const c = createClock()
    const result = advanceDays(c, 84)
    expect(result.season).toBe('hiver')
    expect(result.day).toBe(84)
  })
})
