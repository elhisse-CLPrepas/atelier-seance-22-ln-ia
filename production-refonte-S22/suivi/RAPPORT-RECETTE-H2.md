# Rapport de recette — S22 V2

Date : 7 décembre 2026. Statut : NON TESTÉ — V2 non produite, attente H1.
Les résultats V1 ne sont pas des preuves de recette V2.

| Contrôle | Attendu | Observé / statut / preuve |
| --- | --- | --- |
| Build puis check | réussite depuis mini-site | NON TESTÉ V2 |
| Onze rubriques | ordre et usages complets | NON TESTÉ |
| Présentation | 24 vues, notes, clavier, projection | NON TESTÉ |
| Interface | palette S21, mobile et focus visibles | NON TESTÉ |
| Anciennes ancres | atelier vers méthode ; carnet conservé | NON TESTÉ |
| Prompts | six copies et accès prompt maître | NON TESTÉ |
| Flashcards | question, réponse, explication, clavier | NON TESTÉ |
| Quiz | correction expliquée et réinitialisation | NON TESTÉ |
| Carnet | demande, réponses et correction préservées | NON TESTÉ |
| Reprise | stockage et JSON V1 lisibles dans V2 | NON TESTÉ |
| JSON invalide | refus sans perte ; annulation du remplacement | NON TESTÉ |
| Stockage indisponible | saisie et export disponibles ; message explicite | NON TESTÉ |
| Conflit entre onglets | aucune sauvegarde écrasée sans contrôle | NON TESTÉ |
| ZIP ouvert | cinq Markdown, JSON et guide ; chemins exacts | NON TESTÉ |
| Validation | décision humaine et statuts explicites | NON TESTÉ |
| Ressources | liens et copies synchronisés | NON TESTÉ |
| Portable | ouverture directe sans serveur | NON TESTÉ |
| Supports associés | textes cohérents ; rendu si modifiés | NON TESTÉ |

Lors de l’exécution : compléter pour chaque ligne date, environnement, résultat observé et chemin de preuve ; corriger puis rejouer les contrôles concernés.

## Recette distincte de la maquette H2 — 7 décembre 2026

Environnement : Edge headless / Playwright, Windows ; bureau 1440 × 1000, mobile 390 × 844. Preuve structurée : ../maquette-H2/resultats-H2.json. Captures dans ../maquette-H2/captures/. Cette recette ne vaut pas recette de la V2 intégrée.

| Attendu | Observé | Statut | Preuve |
| --- | --- | --- | --- |
| Onze rubriques dans l’ordre S21 | onze identifiants exacts | RÉUSSI | JSON et S22-menu-mobile.png |
| Navigation et focus du titre | une seule rubrique visible, H1 ciblé à chaque clic | RÉUSSI | JSON |
| Vues et notes représentatives | trois vues originales, flèches et bornes fonctionnelles | RÉUSSI | JSON et S22-presentation-ordinateur.png |
| Projection puis Échap | mode activé puis quitté | RÉUSSI | JSON et S22-projection.png |
| Saisie sans toucher au stockage | alias d’essai conservé lors de navigation, aucun stockage écrit | RÉUSSI | JSON |
| Carte au clavier | Entrée déplie la réponse et l’explication | RÉUSSI | JSON |
| Ancienne ancre atelier | ouvre Méthode | RÉUSSI | JSON |
| Mobile | menu ouvert/fermé et aucun débordement horizontal du carnet à 390 px | RÉUSSI | JSON et captures mobile |
| Ouverture directe | HTML file lisible, CSS et logo chargés | RÉUSSI | JSON |
| Absence d’erreur JS | aucune erreur détectée | RÉUSSI | JSON |

Relecture visuelle effectuée : accueil S21 et S22, formulaire S22, présentation S22 et accueil mobile. Palette, hiérarchie et panneau des traces conformes à la proposition H1. Pas d’affiche S21 réutilisée comme S22. Le bandeau de maquette et les notices de limites sont propres à H2.

L’outil navigateur intégré était indisponible (erreur de démarrage du bac à sable) ; recours à Edge automatisé. La comparaison repose sur les sources et dist S21 locaux en lecture seule ; concordance avec le site public NON TESTÉE.

Contrôle de non-régression du support actuel : npm run build puis npm run check exécutés depuis mini-site le 7 décembre 2026, RÉUSSI. Aucune différence Git dans mini-site après reconstruction. Ces résultats portent sur la V1 conservée, pas sur l’intégration V2 future.

Contrôle final Git : changement concurrent détecté dans production-refonte-S22/02-PROMPT-MAITRE-PRODUCTION.md (mise en forme principalement), préservé sans intervention. L’index n’a pas été modifié.
