# Graph Report - .  (2026-06-21)

## Corpus Check
- Corpus is ~6,927 words - fits in a single context window. You may not need a graph.

## Summary
- 133 nodes · 148 edges · 19 communities (14 shown, 5 thin omitted)
- Extraction: 86% EXTRACTED · 14% INFERRED · 0% AMBIGUOUS · INFERRED: 21 edges (avg confidence: 0.83)
- Token cost: 35,000 input · 5,500 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Core Clock & Types|Core Clock & Types]]
- [[_COMMUNITY_TypeScript Config|TypeScript Config]]
- [[_COMMUNITY_Package & Dependencies|Package & Dependencies]]
- [[_COMMUNITY_Gacha & Collection Design|Gacha & Collection Design]]
- [[_COMMUNITY_Collecte & Traitement Design|Collecte & Traitement Design]]
- [[_COMMUNITY_NPM Scripts|NPM Scripts]]
- [[_COMMUNITY_Save State & Migrations|Save State & Migrations]]
- [[_COMMUNITY_Phaser Boot & Config|Phaser Boot & Config]]
- [[_COMMUNITY_Time, RNG & Progression Laws|Time, RNG & Progression Laws]]
- [[_COMMUNITY_Project Foundations (Jalon 0)|Project Foundations (Jalon 0)]]
- [[_COMMUNITY_Audio Module|Audio Module]]
- [[_COMMUNITY_Architecture Laws & Audio Contract|Architecture Laws & Audio Contract]]
- [[_COMMUNITY_RNG Module|RNG Module]]
- [[_COMMUNITY_Workflow & Delegation|Workflow & Delegation]]
- [[_COMMUNITY_Mirror-Test Law|Mirror-Test Law]]
- [[_COMMUNITY_Game Pitch|Game Pitch]]

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `scripts` - 8 edges
3. `Type Specimen` - 5 edges
4. `createClock()` - 4 edges
5. `seasonForDay()` - 4 edges
6. `BootScene` - 4 edges
7. `Chaine de traitement (decharnage vers blanchiment)` - 4 edges
8. `advanceSlot()` - 3 edges
9. `advanceDays()` - 3 edges
10. `createInitialState()` - 3 edges

## Surprising Connections (you probably didn't know these)
- `Loi temps simule unique (core/clock.ts)` --references--> `Type Clock (jour/slot/saison)`  [INFERRED]
  CLAUDE.md → docs/TECH_SPEC.md
- `Separation stricte logique / rendu` --references--> `Arborescence cible src/`  [INFERRED]
  CLAUDE.md → docs/TECH_SPEC.md
- `Architecture data-driven (data/)` --conceptually_related_to--> `Rarete pilotee par saison (biome/zone/saison)`  [INFERRED]
  CLAUDE.md → docs/GAME_DESIGN.md
- `Loi RNG unique (core/rng.ts)` --conceptually_related_to--> `Determinisme RNG seede`  [INFERRED]
  CLAUDE.md → docs/TECH_SPEC.md
- `Loi temps simule unique (core/clock.ts)` --conceptually_related_to--> `Modele de temps simule (creneaux/jours/saisons)`  [INFERRED]
  CLAUDE.md → docs/GAME_DESIGN.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Les quatre piliers du gameplay** — game_design_pilier_collecte, game_design_pilier_traitement, game_design_pilier_gacha, game_design_pilier_collection [EXTRACTED 1.00]
- **Lois d'architecture (core pur, RNG, clock, save, audio)** — claude_separation_logic_rendu, claude_rng_unique, claude_clock_unique, claude_save_localstorage, claude_audio_protege [EXTRACTED 1.00]
- **Composition de SaveState (types cles)** — tech_spec_savestate, tech_spec_specimen, tech_spec_clock, tech_spec_species [INFERRED 0.85]

## Communities (19 total, 5 thin omitted)

### Community 0 - "Core Clock & Types"
Cohesion: 0.15
Nodes (16): advanceDays(), advanceSlot(), SEASON_ORDER, seasonForDay(), SLOT_ORDER, Clock, LootEntry, Quality (+8 more)

### Community 1 - "TypeScript Config"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, moduleResolution, noEmit (+9 more)

### Community 2 - "Package & Dependencies"
Cohesion: 0.13
Nodes (14): dependencies, phaser, devDependencies, eslint, @eslint/js, globals, typescript, typescript-eslint (+6 more)

### Community 3 - "Gacha & Collection Design"
Cohesion: 0.17
Nodes (15): Architecture data-driven (data/), Loi localStorage unique (core/save.ts), Collection et etageres (placement libre), Fusion-chimere (hybride, nom genere), Fusion-completion (fractions n/5), Pilier COLLECTION, Pilier GACHA (rarete + fusion), Rarete pilotee par saison (biome/zone/saison) (+7 more)

### Community 4 - "Collecte & Traitement Design"
Cohesion: 0.22
Nodes (11): Biomes et faune saisonniere, Boucle de session type, Chaine de traitement (decharnage vers blanchiment), Jauge d'odeur et confiscation, Pilier COLLECTE, Pilier TRAITEMENT, Qualite a 4 niveaux (rate/jaune/propre/parfait), JALON 1 — Exploration minimale (+3 more)

### Community 5 - "NPM Scripts"
Cohesion: 0.25
Nodes (8): scripts, build, check, dev, lint, preview, test, test:watch

### Community 6 - "Save State & Migrations"
Cohesion: 0.46
Nodes (5): createClock(), createInitialState(), loadState(), migrate(), saveState()

### Community 8 - "Time, RNG & Progression Laws"
Cohesion: 0.33
Nodes (6): Loi temps simule unique (core/clock.ts), Loi RNG unique (core/rng.ts), Progression et quetes/achievements, Modele de temps simule (creneaux/jours/saisons), JALON 4 — Progression et quetes, Determinisme RNG seede

### Community 9 - "Project Foundations (Jalon 0)"
Cohesion: 0.40
Nodes (5): Favicon logo (forme eclair/V violet), index.html point d'entree (main.ts), JALON 0 — Fondations techniques, Principe verticale d'abord, Stack technique (TS/Phaser/Vite/Vitest)

### Community 11 - "Architecture Laws & Audio Contract"
Cohesion: 0.50
Nodes (4): Loi audio protege (audio/audio.ts), Separation stricte logique / rendu, Arborescence cible src/, Contrat audio play(eventName)

### Community 13 - "Workflow & Delegation"
Cohesion: 0.67
Nodes (3): Definition de termine (build/test/lois), Delegation implementer/reviewer/Opus, Regle de boucle d'execution (cycle agents)

## Knowledge Gaps
- **53 isolated node(s):** `name`, `private`, `version`, `type`, `dev` (+48 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Type Specimen` connect `Gacha & Collection Design` to `Collecte & Traitement Design`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **Why does `TreatmentStage (machine d'etats)` connect `Collecte & Traitement Design` to `Gacha & Collection Design`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Type Specimen` (e.g. with `Fusion-chimere (hybride, nom genere)` and `Fusion-completion (fractions n/5)`) actually correct?**
  _`Type Specimen` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `name`, `private`, `version` to the rest of the system?**
  _61 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Core Clock & Types` be split into smaller, more focused modules?**
  _Cohesion score 0.14736842105263157 - nodes in this community are weakly interconnected._
- **Should `TypeScript Config` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Should `Package & Dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._