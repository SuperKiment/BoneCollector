// Utilitaires de géométrie 2D pour le clamp dans les limites de la scène.
// Aucun import — module pure sans dépendance.

export interface Bounds {
  width: number
  height: number
}

export interface Vec2 {
  x: number
  y: number
}

/**
 * Retourne un nouveau Vec2 dont le cercle de rayon `radius` centré en `pos`
 * tient entièrement dans le rectangle [0, bounds.width] × [0, bounds.height].
 * Ne mute jamais l'objet `pos` d'entrée.
 */
export function clampToBounds(pos: Vec2, bounds: Bounds, radius: number): Vec2 {
  const minX = radius
  const maxX = bounds.width - radius
  const minY = radius
  const maxY = bounds.height - radius

  return {
    x: Math.max(minX, Math.min(maxX, pos.x)),
    y: Math.max(minY, Math.min(maxY, pos.y)),
  }
}
