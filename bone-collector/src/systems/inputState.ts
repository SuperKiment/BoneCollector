import type Phaser from 'phaser'

export interface MoveInput {
  x: number
  y: number
}

/**
 * Lit les touches clavier (AZERTY + flèches) et retourne un vecteur de déplacement normalisé.
 * Magnitude ∈ {0, 1} : pas d'avantage en diagonale.
 */
export function readMoveVector(
  cursors: Phaser.Types.Input.Keyboard.CursorKeys,
  wasd: Record<string, Phaser.Input.Keyboard.Key>,
): MoveInput {
  const right = (cursors.right?.isDown || wasd['D']?.isDown) ? 1 : 0
  const left  = (cursors.left?.isDown  || wasd['Q']?.isDown) ? 1 : 0
  const down  = (cursors.down?.isDown  || wasd['S']?.isDown) ? 1 : 0
  const up    = (cursors.up?.isDown    || wasd['Z']?.isDown) ? 1 : 0

  const rawX = right - left
  const rawY = down - up

  if (rawX === 0 && rawY === 0) {
    return { x: 0, y: 0 }
  }

  // Normalisation diagonale : diviser par √2 si les deux axes sont actifs
  if (rawX !== 0 && rawY !== 0) {
    return { x: rawX / Math.SQRT2, y: rawY / Math.SQRT2 }
  }

  return { x: rawX, y: rawY }
}
