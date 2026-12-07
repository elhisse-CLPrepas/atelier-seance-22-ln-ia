from pathlib import Path
p=Path('production-refonte-S22/suivi/JOURNAL-DECISIONS.md')
s=p.read_text(encoding='utf-8-sig').replace('| H1 | audit, matrice, plan et projet de README dans suivi | EN ATTENTE | autoriser ou corriger le cadrage avant maquette |','| H1 | audit, matrice, plan et projet de README dans suivi | VALIDÉ par le pilote le 7 décembre 2026 | réaliser la maquette H2 |').replace('| H2 | maquette consultable et captures | NON PRÉSENTÉ | après H1 |','| H2 | production-refonte-S22/maquette-H2/index.html et captures comparatives | EN ATTENTE de décision sur la maquette réalisée | intégrer après accord explicite |')
s+='\nDécision humaine H1 : message « OUI , je valied H1 , passer à la réalisation de la maquette consultable prévue par H2 ». Aucun accord H2/H3 ni instruction de publication V2 reçu.\n\nRéalisation H2 : maquette isolée, CSS S21 repris, onze entrées, trois vues originales S22 et formulaire représentatif. Vérifications dans maquette-H2/resultats-H2.json. Adaptation proposée : panneau des traces S22 sans affiche S21 ; bandeau de statut réservé à la maquette.\n'
p.write_text(s,encoding='utf-8')
p=Path('production-refonte-S22/suivi/PLAN-ET-MISSIONS.md');s=p.read_text(encoding='utf-8-sig');s=s.replace('Statut : PROPOSITION H1, aucun lot de production commencé.','Statut : H1 VALIDÉ ; lot B maquette isolée réalisé, H2 À EXAMINER. Production intégrée en attente H2.');s+='\nLot B effectivement réalisé par le coordinateur dans production-refonte-S22/maquette-H2 uniquement. Aucun fichier opérationnel mini-site modifié. Recette de la maquette réalisée en série par le coordinateur ; aucune relecture indépendante revendiquée.\n';p.write_text(s,encoding='utf-8')
p=Path('production-refonte-S22/suivi/LIVRAISON.md');p.write_text('''# Livraison — S22 V2

Statut : MAQUETTE H2 À EXAMINER ; V2 intégrée À COMPLÉTER.

H1 validé explicitement dans la conversation le 7 décembre 2026. Maquette consultable : ../maquette-H2/index.html. Notice : ../maquette-H2/README.md. Captures : ../maquette-H2/captures/. Résultats : ../maquette-H2/resultats-H2.json.

Livré pour H2 : accueil, navigation des onze rubriques, trois vues représentatives avec notes et projection, formulaire d’essai, exemple de flashcard ; aperçus explicites des autres rubriques. Style S21 repris et adapté aux traces S22. Dix contrôles de maquette réussis dans Edge ; recette V2 complète non réalisée.

Les sources opérationnelles mini-site, le README racine, les documents pédagogiques et le site public sont préservés. Aucun commit, push ou déploiement V2. Le projet de README V2 reste disponible dans README-V2-PROJET.md.

Reste à faire après H2 : intégration complète, reprise JSON/carnet/ZIP, contenus complets, synchronisation des documents concernés, build/check et recette fonctionnelle/visuelle exhaustive, puis présentation H3.

Référence de retour : commit 78d084f2bfe9ae8db75cb6e7a0e81eb0050db9b7 ; restauration sélective après comparaison. La maquette isolée n’a pas remplacé le support.
''',encoding='utf-8')
p=Path('production-refonte-S22/suivi/RAPPORT-RECETTE.md');s=p.read_text(encoding='utf-8-sig');s+='''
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
''';p.write_text(s,encoding='utf-8')
