import { describe, it, expect } from 'vitest'
import { clampToBounds } from '../src/core/bounds.ts'
import type { Vec2, Bounds } from '../src/core/bounds.ts'

const BOUNDS: Bounds = { width: 1600, height: 1200 }
const R = 16

describe('clampToBounds — centre dans les limites', () => {
  it('position centrale (800,600) inchangée', () => {
    const pos: Vec2 = { x: 800, y: 600 }
    expect(clampToBounds(pos, BOUNDS, R)).toEqual({ x: 800, y: 600 })
  })
})

describe('clampToBounds — débordements horizontaux', () => {
  it('débord gauche x=-50 → x clampé à radius', () => {
    const pos: Vec2 = { x: -50, y: 600 }
    expect(clampToBounds(pos, BOUNDS, R)).toEqual({ x: R, y: 600 })
  })

  it('débord droit x=2000 → x clampé à width-radius', () => {
    const pos: Vec2 = { x: 2000, y: 600 }
    expect(clampToBounds(pos, BOUNDS, R)).toEqual({ x: BOUNDS.width - R, y: 600 })
  })
})

describe('clampToBounds — débordements verticaux', () => {
  it('débord haut y=-10 → y clampé à radius', () => {
    const pos: Vec2 = { x: 800, y: -10 }
    expect(clampToBounds(pos, BOUNDS, R)).toEqual({ x: 800, y: R })
  })

  it('débord bas y=5000 → y clampé à height-radius', () => {
    const pos: Vec2 = { x: 800, y: 5000 }
    expect(clampToBounds(pos, BOUNDS, R)).toEqual({ x: 800, y: BOUNDS.height - R })
  })
})

describe('clampToBounds — radius pris en compte', () => {
  it('(5,5) radius 16 → (16,16)', () => {
    const pos: Vec2 = { x: 5, y: 5 }
    expect(clampToBounds(pos, BOUNDS, R)).toEqual({ x: 16, y: 16 })
  })
})

describe('clampToBounds — bornes exactes', () => {
  it('(radius, radius) retourné inchangé', () => {
    const pos: Vec2 = { x: R, y: R }
    expect(clampToBounds(pos, BOUNDS, R)).toEqual({ x: R, y: R })
  })

  it('(width-radius, height-radius) retourné inchangé', () => {
    const pos: Vec2 = { x: BOUNDS.width - R, y: BOUNDS.height - R }
    expect(clampToBounds(pos, BOUNDS, R)).toEqual({ x: BOUNDS.width - R, y: BOUNDS.height - R })
  })
})

describe('clampToBounds — non-mutation', () => {
  it("l'objet d'entrée n'est pas muté après appel", () => {
    const pos: Vec2 = { x: -50, y: 5000 }
    const originalX = pos.x
    const originalY = pos.y
    clampToBounds(pos, BOUNDS, R)
    expect(pos.x).toBe(originalX)
    expect(pos.y).toBe(originalY)
  })
})
