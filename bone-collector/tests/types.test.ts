import { describe, it, expect } from 'vitest'
import type { SaveState } from '../src/core/types'

describe('types', () => {
  it('un SaveState minimal est typé correctement', () => {
    const s: SaveState = {
      version: 1,
      clock: { day: 0, slot: 'matin', season: 'printemps' },
      specimens: [],
      unlockedBiomes: [],
      unlockedSlots: ['matin'],
      stationCapacity: { soaking: 1, drying: 1, whitening: 1 },
      shelves: [],
      collectionIndex: {},
      completedQuests: [],
      odor: {},
      rngSeed: 12345,
    }
    expect(s).toBeDefined()
    expect(s.clock.slot).toBe('matin')
  })
})
