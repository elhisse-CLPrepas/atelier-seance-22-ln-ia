# Maquette H2 — S22 V2

Statut : À EXAMINER PAR LE PILOTE. H1 validé dans la conversation le 7 décembre 2026.

Ouvrir index.html directement dans Edge, Chrome ou Firefox, en conservant le dossier dans le pack. Aucun build requis.

Accès local pendant cette session : http://127.0.0.1:8022/production-refonte-S22/maquette-H2/

## Ce qui est consultable

- Accueil complet avec identité S22, cinq traces, durée et continuité du module.
- Navigation des onze rubriques dans l’ordre S21 ; autres rubriques présentées comme aperçus H2.
- Trois vues représentatives tirées sans modification du texte des vues S22 ; notes, clavier et mode projection.
- Formulaire représentatif : point de départ, demande/réponse, correction et statuts.
- Exemple de flashcard accessible au clavier.

La maquette reprend style.css de S21, complété par maquette.css. Elle utilise le logo S22 existant et un panneau des livrables, sans reprendre une affiche S21. Les sources du mini-site, les supports pédagogiques et le carnet réel sont inchangés. Aucune saisie de maquette n’est stockée ; elle disparaît au rechargement. Aucun import/export simulé.

## Preuves

Voir captures/ et resultats-H2.json. Vérification : Edge headless avec Playwright, 1440 × 1000 et 390 × 844, le 7 décembre 2026. Dix contrôles réussis. Les captures d’accueil S21 et S22, de présentation, du carnet, de projection et de mobile ont été produites ; accueil, formulaire, présentation et mobile S22 relus visuellement.

L’outil navigateur intégré a échoué au démarrage. La vérification a utilisé Edge via Playwright, installé uniquement dans verification/node_modules (ignoré par Git). La référence comparative est le dist S21 local en lecture seule, pas une capture du site public.

## Reproduire la vérification

Depuis la racine S22, lancer un serveur local sur le port 8022. Pour la comparaison, lancer le dist S21 sur 8021. Avec Playwright disponible dans verification/node_modules, exécuter node production-refonte-S22/maquette-H2/verifier.cjs. Le générateur generer.py lit les trois premières vues du support S22 ; style.css est une copie du modèle S21.

## Décision H2 attendue

Examiner l’accueil, les onze entrées, la présentation, le formulaire et le mobile. Accepter le style pour généralisation ou préciser les corrections. L’accord H2 autorisera l’intégration des onze rubriques complètes et la recette V2. Aucun commit, push ou déploiement de la refonte sans instruction distincte.
