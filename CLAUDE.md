# CLAUDE.md

Projet : jeu 2D de collecte et traitement d'ossements animaux. TypeScript + Phaser 3 + Vite.
Lis `docs/GAME_DESIGN.md` et `docs/TECH_SPEC.md` avant toute tâche de conception. Ne les relis pas intégralement à chaque petite tâche : référence la section utile.

## Stack
- TypeScript strict, Phaser 3, Vite, Vitest.
- Persistance localStorage via `core/save.ts` uniquement.
- 100 % client, pas de backend.

## Lois d'architecture (non négociables)
- `core/` = logique pure. INTERDICTION d'importer `phaser` dans `core/`.
- RNG : uniquement via `core/rng.ts`. JAMAIS `Math.random()` ailleurs.
- Temps : uniquement via `core/clock.ts` (temps simulé). JAMAIS `Date.now()` dans la logique.
- localStorage : uniquement dans `core/save.ts`.
- Audio : uniquement via `audio/audio.ts`, lecture protégée try/catch, no-op si fichier absent.
- Données (espèces, biomes, zones, loot, recettes, quêtes) : dans `data/`, jamais en dur dans `core/`.
- Pas de `<form>` HTML.
- Chaque module `core/*` a un test miroir dans `tests/`.

## Style de code
- Nommage explicite en anglais pour le code, commentaires en français acceptés.
- Fonctions pures privilégiées dans `core/`. Effets de bord isolés.
- Pas de `any` implicite. Types exportés depuis `core/types.ts`.
- Petits modules. Si un fichier dépasse ~250 lignes, proposer un découpage.

## Workflow de travail
- Travailler par tâches ATOMIQUES (2 à 4 par cycle). Une tâche = un objectif vérifiable.
- Après chaque lot : `npm run build` doit passer, `npm test` doit passer, le comportement doit être vérifié (et screenshot si visuel).
- Ne pas anticiper de features hors du lot courant. Pas de spéculation.
- Avant d'écrire du code de gameplay, vérifier que la donnée correspondante existe dans `data/`.

## Délégation
- La planification et la review se font en Opus.
- L'implémentation des tâches atomiques est déléguée au subagent `implementer` (modèle moins coûteux).
- La vérification post-implémentation passe par le subagent `reviewer`.

## Commandes
- `npm run dev` : serveur de dev.
- `npm run build` : build de prod (doit toujours passer).
- `npm test` : tests Vitest (doit toujours passer).
- `npm run check` : tsc --noEmit + lint (à mettre en place au jalon 0).

## Définition de "terminé" pour une tâche
1. Le code compile (`npm run build`).
2. Les tests passent (`npm test`).
3. Aucune loi d'architecture violée (grep : pas de phaser dans core, pas de Math.random hors rng, pas de Date.now dans la logique).
4. Le comportement attendu est constaté.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- For codebase questions, first run `graphify query "<question>"` when graphify-out/graph.json exists. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
