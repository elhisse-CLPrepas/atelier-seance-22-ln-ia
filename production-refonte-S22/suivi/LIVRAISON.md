# Livraison — Mini-site S22 V2 — H3

7 décembre 2026. Statut : VALIDÉ PAR LE PILOTE À H3 le 7 décembre 2026 — publication autorisée.

## Ouvrir

- V2 locale : http://127.0.0.1:8022/mini-site/dist/
- V1 conservée : http://127.0.0.1:8022/mini-site/dist/v1/
- Comparaison : http://127.0.0.1:8022/mini-site/dist/comparaison.html
- Sans serveur : mini-site/dist/ouvrir-sans-installation.html ; mini-site/dist/v1/ouvrir-sans-installation.html ; mini-site/dist/comparaison.html.
- Entrée du pack : COMMENCER-ICI.html. Conserver les dossiers complets.

## Résultat

Onze rubriques complètes, style S21 validé à H2 ; 24 vues et notes conservées ; six prompts ; dix flashcards ; huit situations de quiz expliquées ; carnet S22 et JSON V1 compatibles ; Validation et Portfolio distincts ; cinq traces et exports conservés. Ancienne ancre atelier compatible.

V1 — Version initiale figée depuis 78d084f sous public/v1 et dist/v1, avec bandeau et lien retour. V2 — Atelier complet prévue à la racine. Page de comparaison et documentation des différences. La V1 figée ne fige pas les saisies ; les deux versions partagent le carnet sur une même origine.

## Fichiers et contrôles

Interface : mini-site/src/pages.js, navigation.js, complements.js, main.js, style.css et data.js. Versions et tests : package.json, package-lock.json, tools/check.mjs. Ressources : public/comparaison.html, public/v1 et ressources/README-V2.md, NOTE-V2.md, GUIDE-DEMO.md. Entrées/documentation : README.md, NOTE-V2.md, COMMENCER-ICI.html. Sorties dist reconstruites.

Détail des fichiers à relire : FICHIERS-A-RELIRE.txt (comprend aussi les préparations H1/H2 et le changement concurrent de prompt, à traiter séparément). Empreintes du livrable : MANIFESTE-S22-V2.json à la racine.

Build et check RÉUSSIS. 20 contrôles navigateur réussis ; 4 contrôles complémentaires ; deux ZIP ouverts indépendamment et invariants pédagogiques comparés par empreinte. Les onze rubriques et 24 vues ont été relues visuellement. Voir RAPPORT-RECETTE.md et preuves-v2/. Données de recette synthétiques, aucune preuve candidat certifiée.

## Limites et décisions restantes

Pas de défaut technique bloquant connu dans la recette exécutée. Mobile physique NON TESTÉ ; émulation 390 px réalisée. Les supports pédagogiques PPTX/PDF/Word originaux et leurs 24 textes sont conservés, avec correspondance de navigation dans NOTE-V2. Ils ne portent pas une validation automatique de l’interface V2.

H3 est validé explicitement le 7 décembre 2026. Le pilote autorise le commit, le push et le déploiement de cette version. Le workflow Pages publie la V2, /v1/ et comparaison.html depuis le même dist après envoi sur main. Déploiement RÉUSSI : workflow 47893029209, commit 3fd67bd2bed24e968d04d20868c6d1633ea8eb58. Sept contrôles publics ont réussi après publication (voir preuves-v2/resultats-deploiement.json).

## Retour et suite

Référence initiale : 78d084f2bfe9ae8db75cb6e7a0e81eb0050db9b7. Retour sélectif après examen des changements ; aucun reset global. L’archive public/v1 reste figée et vérifiée.

Après acceptation H3 et instruction de publication : relire l’index complet, conserver la modification concurrente du prompt hors du commit choisi, versionner les seuls fichiers autorisés, envoyer main, contrôler le workflow et les trois accès publics. Ne jamais déclarer une validation pédagogique absente.

## Publication effectivement vérifiée — 7 décembre 2026

- V2 : https://elhisse-clprepas.github.io/atelier-seance-22-ln-ia/ — HTTP 200, onze rubriques et statut H3 visibles.
- V1 : https://elhisse-clprepas.github.io/atelier-seance-22-ln-ia/v1/ — HTTP 200, sept rubriques et bandeau de version conservée.
- Comparaison : https://elhisse-clprepas.github.io/atelier-seance-22-ln-ia/comparaison.html — HTTP 200, accès aux deux versions testé.

Les PDF V1/V2 et le README V2 sont accessibles. L’empreinte du CSS V1 distant correspond au manifeste. Captures : preuves-v2/public-V2.png et public-comparaison.png.

Premier workflow 47892722984 en échec : normalisation Git des fins de ligne de l’archive. Correction dans .gitattributes, contrôle strict conservé et workflow 47893029209 réussi. Le commit fcd37db livre la refonte ; 3fd67bd corrige sa portabilité. La clôture documentaire consigne ces résultats sans modifier l’application.

La seule modification locale extérieure à la livraison reste production-refonte-S22/02-PROMPT-MAITRE-PRODUCTION.md, préservée hors des commits de cette mission.
