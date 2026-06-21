# GAME_DESIGN.md — Bone Collector (titre provisoire)

## 1. Pitch
On incarne un enfant/ado passionné de récolte d'os. Les parents prêtent un coin de jardin inutilisé, des bacs, des liquides dégraissants et accordent des autorisations de sortie. Le joueur explore des biomes, débusque des cadavres et os d'animaux, les traite (trempage, séchage, dégraissage, blanchiment) et arrange sa collection sur des étagères qu'il décore.

## 2. Ton et direction
- Zen, lent, facile à jouer. Pas de pression d'échec punitif, pas de game over.
- Thème mort/charogne assumé, présenté de façon naturaliste et non gore.
- Démarrage sur espèces réelles, ajout de créatures fantastiques plus tard via la mécanique de chimères.
- Jeu purement systémique au départ. Pas de narration scriptée. Le cadre (enfant + parents) sert de fiction d'habillage aux systèmes.

## 3. Les quatre piliers
1. COLLECTE (exploration + skill) : chercher et débusquer des os sur une carte explorable.
2. TRAITEMENT (skill + attente) : nettoyer les os via une chaîne de stations.
3. GACHA (rareté saisonnière + fusion) : la rareté des espèces dépend du biome/zone/saison ; fusion de squelettes.
4. COLLECTION (management + déco) : remplir et arranger des étagères, compléter un index espèce × qualité.

## 4. Modèle de temps (FONDATION)
- Temps SIMULÉ interne uniquement. Aucune dépendance au temps réel. Fermer le jeu met tout en pause.
- Horloge interne : un jour est découpé en créneaux (matin / midi / soir). Au-dessus, un calendrier de saisons/mois pilote la rareté.
- Sortir explorer consomme du temps de jeu (un créneau ou un budget de minutes-de-jeu par sortie). Les parents imposent une heure de retour : la sortie se termine quand le budget est épuisé.
- Les timers de traitement (trempage, blanchiment) sont comptés en JOURS DE JEU. Ils avancent quand le joueur effectue des actions/sorties, jamais en temps réel hors session.
- Les autorisations de sortir matin / midi / soir se débloquent par quêtes et achievements.

## 5. Carte et collecte
- Vraie carte 2D explorable. Le cœur du fun est de chercher et débusquer.
- Un avatar se déplace dans une zone. Des "spots" fouillables sont disséminés (visibles ou cachés).
- Collecte de base : approcher un spot et cliquer pour fouiller/ramasser.
- Mini-jeux de collecte spécifiques (post-MVP) : pousser les feuilles d'un buisson, creuser, soulever, façon micro-tâches. Optionnels selon le spot.
- Contrainte temps : chaleur/froid et heure de retour limitent la durée d'une sortie.

### Biomes (ordre d'implémentation)
1. Ville
2. Forêt de ville
3. Forêt de campagne
4. Champs
5. Montagne basse
6. Montagne haute
7. Mer
8. Lac
(extensible)

Chaque biome a une faune attribuée, pondérée par la saison.

### État du cadavre trouvé
- Frais (vient de mourir) : presque entier, mais beaucoup de nettoyage de chair requis.
- Déjà squelette : peu de nettoyage, mais plus de chances d'être partiel (n/5).
- L'état influence la difficulté de traitement et la complétude initiale.

## 6. Chaîne de traitement
Étapes dans l'ordre :
1. DÉCHARNAGE (si chair présente), deux méthodes au choix :
   - Trempage eau : rapide, mais l'eau se salit (à vider), génère beaucoup d'odeur.
   - Insectes (dermestes) : lent, peu d'entretien, plus propre, peu d'odeur.
2. SÉCHAGE : mettre au soleil. Dépend des créneaux/jours.
3. DÉGRAISSAGE : savon dégraissant. Sinon l'os reste jaune et pue. Étape de SKILL.
4. BLANCHIMENT : eau oxygénée. Étape avec timer + skill.

### Nature de chaque étape
- Trempage / insectes / séchage / blanchiment = attente (timer en jours de jeu).
- Dégraissage = action de skill.

### Échec et qualité
Résultat discret à 4 niveaux : RATÉ / JAUNE / PROPRE / PARFAIT.
- Trop longtemps dans l'eau → l'os se ramollit/casse → RATÉ ou complétude réduite.
- Dégraissage insuffisant → JAUNE.
- Blanchiment bien mené + dégraissage correct → PROPRE ou PARFAIT.
La qualité est déterminée par les choix du joueur à chaque étape (durées, skill).

### Jauge d'odeur
- Chaque bac de trempage a une jauge d'odeur. Méthode eau = montée rapide. Insectes = montée lente.
- Odeur trop haute → les parents confisquent temporairement un ou plusieurs slots.

## 7. Ressources
Pas de gestion de ressources consommables ni de monnaie. Les parents fournissent et autorisent. La rareté limitante est l'ESPACE (slots de bacs, stations) et le TEMPS (autorisations de sortie).

## 8. Gacha / rareté
- Pas de loot box ni de monnaie de tirage. La "monnaie" est l'autorisation de sortie accordée par les parents.
- Rareté pilotée par saison : chaque espèce possède une table {biome, zone, saison} → poids d'apparition.
  - Ex : hirondelles très présentes près des églises au printemps ; rouges-gorges en hiver.
- Tiers de rareté : COMMUN / RARE / TRÈS RARE / "POURQUOI EST-IL ICI ?" (poids quasi nul hors contexte, easter egg).

### Fusion — deux mécaniques SÉPARÉES
1. FUSION-COMPLÉTION (même espèce) : les squelettes partiels sont fractionnés en cinquièmes. Additionner des fractions de la même espèce pour atteindre 5/5 = squelette entier. Ex : 2/5 + 3/5 → entier.
2. FUSION-CHIMÈRE (espèces différentes) : consomme deux spécimens entiers d'espèces différentes pour produire un hybride cosmétique au nom généré algorithmiquement (martre + hirondelle → "marondelle"). Les chimères ont leur propre sous-section de collection.

## 9. Collection
- Support : étagères physiques à arranger. Le joueur place les spécimens et décore (bois, cosmétiques).
- L'arrangement et la décoration FONT partie du gameplay (placement libre).
- Index de complétion : par ESPÈCE × QUALITÉ. Chaque combinaison espèce+qualité est une entrée distincte.
- Les chimères forment une collection séparée.

### Récompenses de complétion
- Déblocage de nouveaux biomes.
- Meilleure qualité de nettoyage / équipement amélioré.
- Plus d'étagères et de slots.
- Cosmétiques.

## 10. Management / progression
- Le joueur gère : étagère(s), équipements (stations de traitement), nombre de slots.
- Progression : nouveaux slots, nouveaux biomes, plus de temps dehors, accès à de nouveaux créneaux (matin/midi/soir) débloqués par quêtes/achievements (ex : "trouver l'oiseau préféré de maman", "obtenir une espèce rare").
- Pas d'économie monétaire. Tout passe par les récompenses de quête/achievement.

## 11. Boucle de session type
1. Sortir chercher des os :
   a. choisir le biome ;
   b. explorer, repérer et fouiller les spots ;
   c. rentrer (temps épuisé ou retour volontaire).
2. Nettoyer et préparer les os avec les équipements :
   a. trempage/insectes pour certains ;
   b. dégraissage, blanchiment pour d'autres.
3. Arranger l'étagère :
   a. poser des cosmétiques ;
   b. ajouter les nouveaux os ;
   c. (partage réseaux — post-MVP).

## 12. Plateforme et contrôles
- PC, clavier + souris.
- Manette : ignorée pour le premier jouable, ajout possible ensuite sans refonte.
- Sans fin. Objectif terminal informel = collection 100 %.

## 13. Direction artistique
- Premier jouable : vectoriel (formes simples, lisibles).
- Cible : pixel art avec shaders.
- Audio : logique de son en place dès le départ (noms d'événements + lecture protégée par try/catch si l'asset manque). Les sons réels seront fournis plus tard par le créateur.