import Phaser from 'phaser'
import { ZONES } from '../data/zones'
import { SPOTS } from '../data/spots'
import type { SpotDef } from '../data/spots'
import { SPECIES_BY_ID } from '../data/species'
import { readMoveVector } from '../systems/inputState'
import type { MoveInput } from '../systems/inputState'
import { createRng } from '../core/rng'
import { createClock } from '../core/clock'
import { spotsForZone, nearestSearchableSpot } from '../core/spots'
import type { SpotState } from '../core/spots'
import { searchSpot } from '../core/search'
import type { Specimen } from '../core/types'

const SEARCH_REACH  = 64
const WORLD_WIDTH   = 1600
const WORLD_HEIGHT  = 1200
const AVATAR_RADIUS = 16
const AVATAR_SPEED  = 220

export class MapScene extends Phaser.Scene {
  private avatar!: Phaser.Types.Physics.Arcade.ImageWithDynamicBody
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys
  private wasd!: Record<string, Phaser.Input.Keyboard.Key>

  // RNG seedé constant pour dev (à brancher sur save plus tard)
  private rng = createRng(1)
  private clock = createClock()
  private spotState: SpotState = {}
  private collected: Specimen[] = []
  private spots!: SpotDef[]
  private spotObjects = new Map<string, Phaser.GameObjects.Arc>()
  private highlightedId: string | null = null

  constructor() {
    super({ key: 'MapScene' })
  }

  create(): void {
    // Limites du monde physique
    this.physics.world.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT)

    // Fond de la carte
    this.add.rectangle(0, 0, WORLD_WIDTH, WORLD_HEIGHT, 0x2b3a2e).setOrigin(0)

    // Bordure décorative
    this.add.graphics().lineStyle(4, 0xe8d5b0).strokeRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT)

    // Libellé de la zone lu depuis data/
    const zone = ZONES.find(z => z.id === 'abords_eglise')
    this.add
      .text(20, 20, zone?.displayName ?? '', {
        fontSize: '20px',
        color: '#e8d5b0',
      })
      .setScrollFactor(0)

    // Spots de fouille pour la zone active (dessinés avant l'avatar)
    this.spots = spotsForZone(SPOTS, 'abords_eglise')
    for (const spot of this.spots) {
      const c = this.add
        .circle(spot.x, spot.y, 14, 0xc9a24b)
        .setStrokeStyle(2, 0x6b5a2a)
      this.spotObjects.set(spot.id, c)
    }

    // Texture avatar générée par code (cercle doré)
    const g = this.add.graphics()
    g.fillStyle(0xffcf6e, 1)
    g.fillCircle(AVATAR_RADIUS, AVATAR_RADIUS, AVATAR_RADIUS)
    g.generateTexture('avatar', AVATAR_RADIUS * 2, AVATAR_RADIUS * 2)
    g.destroy()

    // Corps physique de l'avatar (depth élevé pour rester visible devant les spots)
    this.avatar = this.physics.add.image(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, 'avatar')
    this.avatar.setCircle(AVATAR_RADIUS)
    this.avatar.setCollideWorldBounds(true)
    this.avatar.setDepth(10)

    // Input clavier : flèches + AZERTY (Z/Q/S/D)
    this.cursors = this.input.keyboard!.createCursorKeys()
    this.wasd = this.input.keyboard!.addKeys('Z,Q,S,D') as Record<string, Phaser.Input.Keyboard.Key>

    // Clic pour fouiller le spot le plus proche
    this.input.on('pointerdown', () => this.handleSearch())

    // Caméra : suit l'avatar avec léger lissage
    this.cameras.main.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT)
    this.cameras.main.startFollow(this.avatar, true, 0.1, 0.1)
  }

  update(): void {
    const v: MoveInput = readMoveVector(this.cursors, this.wasd)
    this.avatar.setVelocity(v.x * AVATAR_SPEED, v.y * AVATAR_SPEED)

    // Calcul de proximité : surbrillance du spot le plus proche dans SEARCH_REACH
    const target = nearestSearchableSpot(
      { x: this.avatar.x, y: this.avatar.y },
      this.spots,
      this.spotState,
      SEARCH_REACH,
    )

    if (target?.id !== this.highlightedId) {
      // Retirer la surbrillance de l'ancien spot
      if (this.highlightedId !== null) {
        this.spotObjects.get(this.highlightedId)?.setScale(1)
      }
      // Appliquer la surbrillance au nouveau spot
      if (target !== null) {
        this.spotObjects.get(target.id)?.setScale(1.4)
      }
      this.highlightedId = target?.id ?? null
    }
  }

  private handleSearch(): void {
    const target = nearestSearchableSpot(
      { x: this.avatar.x, y: this.avatar.y },
      this.spots,
      this.spotState,
      SEARCH_REACH,
    )
    if (!target) return

    const res = searchSpot({
      spotId: target.id,
      biomeId: 'ville',
      zoneId: 'abords_eglise',
      clock: this.clock,
      rng: this.rng,
      state: this.spotState,
    })

    this.spotState = res.state
    this.collected.push(res.specimen)

    // Griser le spot fouillé
    this.spotObjects.get(target.id)?.setFillStyle(0x555555).setScale(1)
    this.highlightedId = null

    // Feedback flottant
    const species = SPECIES_BY_ID[res.specimen.speciesId]
    const name = species?.displayName ?? res.specimen.speciesId
    const label = `${name} · compl. ${res.specimen.completeness}/5 · ${res.specimen.flesh ? 'frais' : 'sec'}`
    const text = this.add
      .text(target.x, target.y - 28, label, {
        fontSize: '16px',
        color: '#ffffff',
        backgroundColor: '#000000a0',
      })
      .setOrigin(0.5)
      .setDepth(20)

    this.tweens.add({
      targets: text,
      y: target.y - 60,
      alpha: 0,
      duration: 1200,
      onComplete: () => text.destroy(),
    })
  }
}
