# ROADMAP.md

Principe : verticale d'abord. On construit une colonne vertébrale jouable minimale avant d'ajouter du contenu. Un seul biome, une seule zone, une seule espèce au début. On ne multiplie qu'après que la boucle complète tient.

Chaque jalon = plusieurs lots. Chaque lot = 2 à 4 tâches atomiques. Ne pas commencer un jalon avant que le précédent passe build + test + vérification.

---

## JALON 0 — Fondations techniques
But : projet qui démarre, tooling en place, lois d'architecture applicables.
Lots :
- Init Vite + TypeScript strict + Phaser. Page qui affiche une scène vide.
- Vitest configuré. `npm run check` (tsc --noEmit + lint). Un test trivial passe.
- `core/types.ts`, `core/rng.ts` (seedé), `core/clock.ts` (créneaux/jours/saisons) avec tests.
- `audio/audio.ts` (play no-op protégé). `core/save.ts` (load/save localStorage, version 1) avec test.
Critère de sortie : build + test + check verts. Une scène Phaser s'affiche. Save/load d'un état vide fonctionne.

## JALON 1 — Exploration minimale (1 biome, 1 zone)
But : prouver le pilier COLLECTE.
Lots :
- `data/` minimal : 1 biome (Ville), 1 zone, 3 espèces réelles, 1 table de loot saisonnière.
- `MapScene` : avatar déplaçable clavier dans une zone bornée. Caméra simple.
- Spots fouillables disséminés. Approcher + clic = fouiller. `core/rarity.ts` résout l'espèce trouvée (pondérée saison) et crée un Specimen brut.
- `UIScene` : affiche jour, créneau, saison, budget de temps de sortie. Sortir consomme du temps ; retour forcé quand épuisé.
Critère de sortie : on sort, on explore, on fouille des spots, on récolte des specimens bruts, le temps s'écoule, on rentre. Inventaire brut persistant.

## JALON 2 — Chaîne de traitement
But : prouver le pilier TRAITEMENT.
Lots :
- `core/treatment.ts` : machine d'états raw→defleshing→drying→degreasing→whitening→done, timers en jours de jeu, calcul de qualité. Tests exhaustifs.
- `core/odor.ts` : jauge d'odeur, méthode eau vs insectes, seuil de confiscation. Tests.
- `WorkshopScene` : stations (trempage/insectes, séchage, dégraissage, blanchiment) avec capacité limitée. Placer un specimen dans une station.
- Dégraissage = mini-action de skill. Blanchiment = timer + skill. Résultat qualité affiché.
Critère de sortie : un specimen brut traverse toute la chaîne, en ressort avec une qualité, l'odeur monte et peut confisquer un slot, l'avancement des jours fait progresser les timers.

## JALON 3 — Collection et étagères
But : prouver le pilier COLLECTION.
Lots :
- `core/collection.ts` : index espèce×qualité, calcul de complétion. Tests.
- `ShelfScene` : étagère, placement libre de specimens terminés, cosmétiques de base (bois).
- `core/fusion.ts` : fusion-complétion (fractions n/5 même espèce → entier). Tests.
- Fusion-chimère (2 espèces entières → hybride, nom généré algorithmiquement). Sous-collection chimères. Tests du générateur de nom.
Critère de sortie : specimens terminés posés sur étagère, décor posable, index se remplit, fusion-complétion et fusion-chimère fonctionnent.

## JALON 4 — Progression et quêtes
But : fermer la boucle longue.
Lots :
- `core/progression.ts` : quêtes/achievements, déblocages (biomes, slots, créneaux). Tests.
- Autorisations parentales : débloquer matin/midi/soir via quêtes. Récompenses appliquées à l'état.
- 2-3 quêtes de départ (ex : oiseau préféré de maman, première espèce rare).
- Boucle complète vérifiée de bout en bout sur une session.
Critère de sortie : accomplir une quête débloque concrètement une ressource (slot/biome/créneau). Boucle session complète jouable.

## JALON 5 — Élargissement de contenu
But : passer de prototype à jeu.
Lots (itératifs, data-driven, peu de code) :
- Ajouter biomes 2→8 et leur faune saisonnière.
- Étendre les espèces et les tables de loot.
- Mini-jeux de collecte spécifiques (buisson, creuser).
- Multiples étagères, plus de cosmétiques.
Critère de sortie : plusieurs biomes jouables, rareté saisonnière sensible, collection conséquente.

## POST-MVP (non planifié en détail)
- Passage vectoriel → pixel art + shaders.
- Sons réels branchés sur les événements existants.
- Partage réseaux de l'étagère.
- Support manette.
- Slots de sauvegarde multiples.

---

## Règle de boucle d'exécution (à chaque cycle)
1. Prompt général + pointer le jalon/lot courant de ce fichier.
2. Opus (Plan Mode) définit 2-4 tâches atomiques du lot.
3. Validation humaine du plan.
4. Délégation au subagent `implementer`.
5. Vérification : build + test + check + comportement (+ screenshot si visuel) via `reviewer`.
6. Commit. `/clear`.
7. Opus définit le lot suivant. Retour à 2.