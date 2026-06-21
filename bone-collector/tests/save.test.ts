import { describe, it, expect, beforeEach } from 'vitest'
import {
  SAVE_KEY,
  CURRENT_VERSION,
  createInitialState,
  saveState,
  loadState,
  migrate,
} from '../src/core/save'

beforeEach(() => {
  const store = new Map<string, string>()
  globalThis.localStorage = {
    getItem: (k: string) => (store.has(k) ? store.get(k)! : null),
    setItem: (k: string, v: string) => { store.set(k, v) },
    removeItem: (k: string) => { store.delete(k) },
    clear: () => { store.clear() },
    key: (i: number) => [...store.keys()][i] ?? null,
    get length() { return store.size },
  } as Storage
})

describe('createInitialState', () => {
  it('version === 1', () => {
    const state = createInitialState(123)
    expect(state.version).toBe(1)
  })

  it('rngSeed est conservé', () => {
    const state = createInitialState(123)
    expect(state.rngSeed).toBe(123)
  })

  it('clock = { day: 0, slot: matin, season: printemps }', () => {
    const state = createInitialState(123)
    expect(state.clock).toEqual({ day: 0, slot: 'matin', season: 'printemps' })
  })

  it('tableaux vides par défaut', () => {
    const state = createInitialState(0)
    expect(state.specimens).toEqual([])
    expect(state.unlockedBiomes).toEqual([])
    expect(state.shelves).toEqual([])
    expect(state.completedQuests).toEqual([])
  })

  it('objets vides par défaut', () => {
    const state = createInitialState(0)
    expect(state.collectionIndex).toEqual({})
    expect(state.odor).toEqual({})
  })

  it('unlockedSlots contient matin', () => {
    const state = createInitialState(0)
    expect(state.unlockedSlots).toContain('matin')
  })

  it('stationCapacity initial', () => {
    const state = createInitialState(0)
    expect(state.stationCapacity).toEqual({ soaking: 1, drying: 1, whitening: 1 })
  })
})

describe('saveState / loadState round-trip', () => {
  it('saveState puis loadState redonne un objet profondément égal', () => {
    const state = createInitialState(42)
    saveState(state)
    const loaded = loadState()
    expect(loaded).toEqual(state)
  })
})

describe('loadState robustesse', () => {
  it('renvoie null quand le stockage est vide', () => {
    expect(loadState()).toBeNull()
  })

  it('renvoie null sur JSON corrompu sans lever d\'exception', () => {
    localStorage.setItem(SAVE_KEY, '{pas du json')
    expect(() => loadState()).not.toThrow()
    expect(loadState()).toBeNull()
  })
})

describe('migrate', () => {
  it('un objet de version différente renvoie null', () => {
    expect(migrate({ version: 999 })).toBeNull()
  })

  it('migrate(null) renvoie null', () => {
    expect(migrate(null)).toBeNull()
  })

  it('migrate(42) renvoie null', () => {
    expect(migrate(42)).toBeNull()
  })

  it('un objet de version courante est accepté', () => {
    const state = createInitialState(7)
    expect(migrate(state)).not.toBeNull()
    expect(migrate(state)).toEqual(state)
  })

  it('CURRENT_VERSION est exporté et vaut 1', () => {
    expect(CURRENT_VERSION).toBe(1)
  })
})
