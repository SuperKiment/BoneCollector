import type { Clock, Slot, Season } from './types'

export const SLOT_ORDER: readonly Slot[] = ['matin', 'midi', 'soir']
export const SEASON_ORDER: readonly Season[] = ['printemps', 'ete', 'automne', 'hiver']
export const DAYS_PER_SEASON = 28

/** Horloge initiale : jour 0, matin, printemps. */
export function createClock(): Clock {
  return { day: 0, slot: 'matin', season: 'printemps' }
}

/** Saison dérivée du numéro de jour (rotation cyclique sur les 4 saisons). */
export function seasonForDay(day: number): Season {
  return SEASON_ORDER[Math.floor(day / DAYS_PER_SEASON) % SEASON_ORDER.length]
}

/** Avance d'un créneau : matin→midi→soir→(jour suivant, matin). La saison est recalculée. */
export function advanceSlot(clock: Clock): Clock {
  const currentIndex = SLOT_ORDER.indexOf(clock.slot)
  if (currentIndex < SLOT_ORDER.length - 1) {
    // matin→midi ou midi→soir, même jour
    const newSlot = SLOT_ORDER[currentIndex + 1]
    return { day: clock.day, slot: newSlot, season: seasonForDay(clock.day) }
  } else {
    // soir→matin, jour suivant
    const newDay = clock.day + 1
    return { day: newDay, slot: 'matin', season: seasonForDay(newDay) }
  }
}

/** Avance de n jours (n>=0), même créneau, saison recalculée. Utile pour les timers de traitement. */
export function advanceDays(clock: Clock, days: number): Clock {
  if (days < 0) {
    throw new Error(`advanceDays: days must be >= 0, got ${days}`)
  }
  const newDay = clock.day + days
  return { day: newDay, slot: clock.slot, season: seasonForDay(newDay) }
}
