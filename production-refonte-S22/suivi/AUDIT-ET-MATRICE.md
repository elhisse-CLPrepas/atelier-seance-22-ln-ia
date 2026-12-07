# Audit et matrice — S22 V2 — H1

Date : 7 décembre 2026. Statut : CADRAGE À VALIDER. Support non modifié.

## Référence restaurable

Dépôt autonome S22 ; HEAD : 78d084f2bfe9ae8db75cb6e7a0e81eb0050db9b7.
État de travail et index propres avant audit. Les fichiers suivis du commit constituent la référence restaurable, hors des sorties de build. Aucun reset ni restauration globale : comparer les changements intervenus puis restaurer uniquement les fichiers du lot depuis ce commit, sur demande.

## Sources réellement lues

README S22 ; 06-references/SOURCES-ET-DECISIONS.md ; les trois documents de production ; mini-site/src/main.js, carnet.js, data.js, zip.js ; tools/check.mjs et portable.mjs ; GUIDE-DEMO.md. Modèle local en lecture seule : ../atelier-seance-21-ln-ia/src/pages.js et src/style.css, ainsi que son AGENTS.md. L’URL S21 fournie n’a pas pu être lue par l’outil web ; le modèle local a été utilisé. La concordance visuelle avec la version en ligne reste à vérifier.

## Matrice des onze rubriques

| Cible | Source S22 | Adaptation et fichiers prévus | Recette |
| --- | --- | --- | --- |
| Accueil | accueil, meta et parcours | main.js, style.css : identité et panneau des cinq traces | date, durée, objectif, mobile |
| Présentation | 24 vues et notes | conserver diapositives.json ; habillage des contrôles | 24 vues, notes, clavier, projection |
| Méthode | Atelier guidé, étapes 1 à 6 | isoler la démarche ; ancienne ancre atelier vers methode | séquence et compatibilité du lien |
| Démonstration | GUIDE-DEMO, README avant/après | exposer le cas existant sans modifier projet-exercice | guide et téléchargement, exemple clairement fictif |
| Carnet d’essai | Mon dossier | renommer l’interface ; conserver champs et identifiants | saisie, stockage, JSON, ZIP |
| Prompts | six prompts et prompt maître | présentation S21, contenu S22 | copie des six prompts et accès au maître |
| Flashcards | objectifs, quiz, méthode S22 | ajouter question, réponse et explication | retourner chaque carte au clavier |
| Quiz | huit situations existantes | habillage et explications conservées | réponses, correction et réinitialisation |
| Validation | contrôles et champs de relecture | présenter checklist et grille qualitative ; garder un seul champ par donnée | décision humaine, aucun succès prérempli |
| Portfolio | produirePieces et modèles | guide réel des cinq traces et préparation de preuve 22 | chemins et limites du ZIP |
| Ressources | ressources et sources | conserver documents, ajouter les liens utiles existants | tous les téléchargements |

## Invariants et risques

La V2 du support conserve le schéma JSON version 1 et la clé ln-ia-s22-carnet-v1. Ne pas importer le schéma S21. Les contrôles sont dans carnet-form : leur déplacement doit conserver les écouteurs ou utiliser une délégation explicite sans doublons de champs. Préserver demande, réponse initiale, correction et réponse V2 ; protection des conflits entre onglets et des sauvegardes invalides. ZIP : cinq Markdown, JSON, guide ; ni projet ni captures.

Préserver 90 minutes de socle et 30 facultatives, 7 décembre 2026, horaire à préciser, progression S21 → S22 → S23 → S24, 24 vues et six prompts. La mission des participants reste README seul. Le versionnement du support est un autre périmètre.

Style : bleu #0b1933, or #efc879, papier #f7f5ef, texte #14243c, Segoe UI ; identité, navigation latérale, cartes et panneau des livrables S21. Aucun visuel S21 présenté comme S22.

Les textes des vues restent inchangés dans le plan proposé. Si une correction les touche, synchroniser PPTX/PDF et vérifier leurs rendus. Synchroniser les documents concernés et leurs copies public/ressources avant build.
