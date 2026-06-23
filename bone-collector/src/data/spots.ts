// Définition statique des spots de fouille par zone.
// Un spot est un point géographique dans une zone où le joueur peut chercher des ossements.

export interface SpotDef {
  id: string
  zoneId: string
  x: number
  y: number
}

// 5 spots pour la zone abords_eglise, dans [0,1600]×[0,1200], marge ~120px des bords.
export const SPOTS: readonly SpotDef[] = [
  { id: 'spot_porche',     zoneId: 'abords_eglise', x: 250,  y: 180 },
  { id: 'spot_caniveau',   zoneId: 'abords_eglise', x: 780,  y: 140 },
  { id: 'spot_buisson',    zoneId: 'abords_eglise', x: 1350, y: 420 },
  { id: 'spot_mur_nord',   zoneId: 'abords_eglise', x: 480,  y: 980 },
  { id: 'spot_cimetiere',  zoneId: 'abords_eglise', x: 1200, y: 1050 },
]
