# TECH_SPEC.md — Architecture technique

## 1. Stack
- Langage : TypeScript (strict).
- Moteur : Phaser 3.
- Build : Vite.
- Persistance : localStorage (JSON sérialisé). Une seule sauvegarde au départ, slots multiples possibles plus tard.
- Tests : Vitest pour la logique pure (systèmes de jeu sans rendu).
- Aucune dépendance backend. 100 % client.

## 2. Principes d'architecture
- SÉPARATION STRICTE logique / rendu. Toute la logique de jeu (rareté, traitement, fusion, progression) vit dans des modules purs TypeScript testables, SANS import Phaser. Phaser ne fait que le rendu, l'input et l'ordonnancement des scènes.
- DATA-DRIVEN. Espèces, biomes, zones, tables de loot, recettes de traitement, quêtes : définis dans des fichiers de données (TS typé ou JSON), pas codés en dur dans la logique. Ajouter une espèce = éditer une donnée, pas du code.
- Le temps simulé est géré par une horloge centrale unique. Aucun système ne lit l'horloge réelle.
- Déterminisme : le RNG passe par un module unique avec seed, pour rendre la rareté testable et reproductible.

## 3. Arborescence cible
```
src/
  main.ts                  # bootstrap Phaser
  config/
    gameConfig.ts          # config Phaser, dimensions, scènes
  core/                    # LOGIQUE PURE — aucun import phaser
    clock.ts               # horloge simulée (créneaux, jours, saisons)
    rng.ts                 # RNG seedé
    types.ts               # types partagés (Specimen, Species, etc.)
    rarity.ts              # résolution de loot pondérée {biome,zone,saison}
    treatment.ts           # machine d'états de la chaîne de traitement
    fusion.ts              # fusion-complétion + fusion-chimère (nom généré)
    collection.ts          # index espèce×qualité, complétion
    progression.ts         # déblocages, quêtes, autorisations
    odor.ts                # jauge d'odeur et confiscation de slots
    save.ts                # sérialisation/désérialisation de l'état
  data/                    # DONNÉES — éditables sans toucher la logique
    species.ts
    biomes.ts
    zones.ts
    lootTables.ts
    treatmentRecipes.ts
    quests.ts
  scenes/                  # RENDU phaser
    BootScene.ts
    MapScene.ts            # exploration d'un biome, avatar, spots
    WorkshopScene.ts       # stations de traitement
    ShelfScene.ts          # collection / étagères / déco
    UIScene.ts             # overlay (horloge, créneau, autorisations)
  systems/                 # ponts logique<->phaser (input, spawn de spots)
  audio/
    audio.ts               # lecture protégée try/catch par nom d'événement
  ui/                      # composants d'UI réutilisables
assets/                    # vectoriel puis pixel art
tests/                     # vitest, miroir de core/
```

## 4. Structures de données clés

### Specimen (instance possédée)
```ts
type Quality = 'rate' | 'jaune' | 'propre' | 'parfait';
type TreatmentStage =
  | 'raw'            // brut, juste ramassé
  | 'defleshing'    // trempage ou insectes en cours
  | 'drying'        // séchage
  | 'degreasing'    // dégraissage (skill)
  | 'whitening'     // blanchiment
  | 'done';

interface Specimen {
  id: string;
  speciesId: string;
  completeness: 1 | 2 | 3 | 4 | 5; // cinquièmes possédés
  quality: Quality | null;          // null tant que non terminé
  stage: TreatmentStage;
  stageStartDay: number;            // jour de jeu de début d'étape
  flesh: boolean;                   // chair présente -> déchargnage requis
  isChimera: boolean;
  chimeraName?: string;
  chimeraParents?: [string, string];
}
```

### Species (donnée)
```ts
type Rarity = 'commun' | 'rare' | 'tres_rare' | 'pourquoi_ici';
interface Species {
  id: string;
  displayName: string;
  rarity: Rarity;
  fantastical: boolean; // espèce réelle vs créature inventée
}
```

### Table de loot (donnée)
```ts
interface LootEntry {
  speciesId: string;
  biomeId: string;
  zoneId: string;
  season: Season;
  weight: number;       // poids d'apparition
  freshChance: number;  // proba d'être frais vs déjà squelette
}
```

### Horloge
```ts
type Slot = 'matin' | 'midi' | 'soir';
type Season = 'printemps' | 'ete' | 'automne' | 'hiver';
interface Clock {
  day: number;
  slot: Slot;
  season: Season;
}
```

### Save (état complet)
```ts
interface SaveState {
  version: number;            // versionné pour migrations
  clock: Clock;
  specimens: Specimen[];
  unlockedBiomes: string[];
  unlockedSlots: Slot[];
  stationCapacity: { soaking: number; drying: number; whitening: number };
  shelves: ShelfState[];
  collectionIndex: Record<string, Quality[]>; // speciesId -> qualités obtenues
  completedQuests: string[];
  odor: Record<string, number>; // bacId -> niveau
  rngSeed: number;
}
```

## 5. Règles d'implémentation imposées aux agents
- `core/` ne doit JAMAIS importer `phaser`. Vérifiable par grep ; un test CI peut l'imposer.
- Toute nouvelle espèce/biome/zone passe par `data/`, jamais par une constante dans `core/`.
- Tout accès au hasard passe par `core/rng.ts`. Interdiction d'appeler `Math.random()` ailleurs.
- Tout accès au temps passe par `core/clock.ts`. Interdiction de `Date.now()` dans la logique de jeu.
- L'audio passe par `audio/audio.ts` : `play(eventName)` ne lève jamais si le fichier manque.
- Chaque module de `core/` a un fichier de test miroir dans `tests/`.
- Pas de `<form>` HTML. Interactions via Phaser ou handlers JS directs.
- Pas de localStorage en dehors de `core/save.ts`.

## 6. Save / migrations
- `SaveState.version` incrémenté à chaque changement de schéma.
- `save.ts` contient une fonction de migration v(n) → v(n+1). Ne jamais casser une sauvegarde existante sans migration.

## 7. Audio (contrat)
```ts
// audio/audio.ts
function play(eventName: string): void; // try/catch interne, no-op si absent
```
Les agents appellent `play('pickup')`, `play('whitening_done')`, etc. La table d'événements grandit avec les features. Les fichiers réels seront ajoutés plus tard.