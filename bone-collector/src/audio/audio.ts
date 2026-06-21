// Table d'événements -> chemin d'asset. Vide pour l'instant ; grandira avec les features.
// Ex futur : { pickup: '/assets/audio/pickup.mp3' }
const eventSounds: Record<string, string> = {}

/**
 * Joue le son associé à un événement de jeu.
 * Contrat : NE LÈVE JAMAIS. No-op si l'événement n'est pas mappé,
 * si l'asset est absent, ou si l'API audio n'est pas disponible.
 */
export function play(eventName: string): void {
  const src = eventSounds[eventName]
  if (src === undefined) return // événement non mappé -> no-op silencieux
  try {
    const audio = new Audio(src)
    const result = audio.play()
    // play() renvoie une Promise dans les navigateurs : on avale tout rejet.
    if (result && typeof result.catch === 'function') {
      result.catch(() => {})
    }
  } catch {
    // Asset manquant ou API Audio indisponible (ex: environnement de test) -> no-op.
  }
}
