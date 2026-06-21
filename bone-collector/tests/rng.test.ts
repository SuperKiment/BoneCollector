import { describe, it, expect } from 'vitest'
import { createRng } from '../src/core/rng.ts'

describe('createRng — reproductibilité', () => {
  it('deux instances avec le même seed produisent la même séquence next()', () => {
    const a = createRng(42)
    const b = createRng(42)
    for (let i = 0; i < 5; i++) {
      expect(a.next()).toBe(b.next())
    }
  })

  it('deux instances avec le même seed produisent la même séquence nextInt()', () => {
    const a = createRng(42)
    const b = createRng(42)
    for (let i = 0; i < 5; i++) {
      expect(a.nextInt(0, 100)).toBe(b.nextInt(0, 100))
    }
  })
})

describe('createRng — seeds différents', () => {
  it('createRng(1) et createRng(2) divergent', () => {
    const a = createRng(1)
    const b = createRng(2)
    const seqA = Array.from({ length: 5 }, () => a.next())
    const seqB = Array.from({ length: 5 }, () => b.next())
    // Au moins une valeur doit différer
    const allEqual = seqA.every((v, i) => v === seqB[i])
    expect(allEqual).toBe(false)
  })
})

describe('nextInt — bornes et type', () => {
  it('produit uniquement des valeurs dans [min, max)', () => {
    const rng = createRng(99)
    for (let i = 0; i < 500; i++) {
      const v = rng.nextInt(2, 5)
      expect(v).toBeGreaterThanOrEqual(2)
      expect(v).toBeLessThan(5)
    }
  })

  it('retourne un entier', () => {
    const rng = createRng(7)
    for (let i = 0; i < 50; i++) {
      expect(Number.isInteger(rng.nextInt(0, 10))).toBe(true)
    }
  })

  it('lève une Error si max <= min', () => {
    const rng = createRng(1)
    expect(() => rng.nextInt(5, 5)).toThrow()
    expect(() => rng.nextInt(10, 3)).toThrow()
  })
})

describe('pick', () => {
  it('retourne toujours un élément du tableau', () => {
    const rng = createRng(123)
    const items = ['os', 'crane', 'dent', 'griffe'] as const
    for (let i = 0; i < 100; i++) {
      expect(items).toContain(rng.pick(items))
    }
  })

  it('lève une Error si le tableau est vide', () => {
    const rng = createRng(1)
    expect(() => rng.pick([])).toThrow()
  })
})

describe('weightedPick', () => {
  it("une entrée de poids 0 n'est jamais tirée", () => {
    const rng = createRng(55)
    const entries = [
      { value: 'jamais', weight: 0 },
      { value: 'toujours', weight: 1 },
    ] as const
    for (let i = 0; i < 200; i++) {
      expect(rng.weightedPick(entries)).toBe('toujours')
    }
  })

  it('est déterministe avec un seed fixe', () => {
    const entries = [
      { value: 'A', weight: 1 },
      { value: 'B', weight: 3 },
      { value: 'C', weight: 2 },
    ] as const
    const a = createRng(77)
    const b = createRng(77)
    for (let i = 0; i < 20; i++) {
      expect(a.weightedPick(entries)).toBe(b.weightedPick(entries))
    }
  })

  it('lève une Error si le tableau est vide', () => {
    const rng = createRng(1)
    expect(() => rng.weightedPick([])).toThrow()
  })

  it('lève une Error si la somme des poids est 0', () => {
    const rng = createRng(1)
    expect(() =>
      rng.weightedPick([
        { value: 'x', weight: 0 },
        { value: 'y', weight: 0 },
      ])
    ).toThrow()
  })
})
