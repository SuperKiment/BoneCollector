import { describe, it, expect } from 'vitest'
import { play } from '../src/audio/audio'

describe('audio.play', () => {
  it('ne lève pas pour un événement non mappé (pickup)', () => {
    expect(() => play('pickup')).not.toThrow()
  })

  it('renvoie undefined pour un événement non mappé', () => {
    const result = play('pickup')
    expect(result).toBeUndefined()
  })

  it('ne lève pas pour une chaîne arbitraire', () => {
    expect(() => play('whatever')).not.toThrow()
  })

  it('ne lève pas pour une chaîne vide', () => {
    expect(() => play('')).not.toThrow()
  })

  it('ne lève pas appelé plusieurs fois d\'affilée', () => {
    expect(() => {
      play('sound_a')
      play('sound_b')
      play('sound_c')
      play('pickup')
      play('whatever')
    }).not.toThrow()
  })
})
