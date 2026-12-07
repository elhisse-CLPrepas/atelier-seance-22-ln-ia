# Rapport de recette — Mini-site S22 V2 — H3

Date : 7 décembre 2026. Statut technique : RECETTE RÉUSSIE. Décision du pilote : H3 VALIDÉ le 7 décembre 2026 ; commit, push et déploiement autorisés.

## Environnement et périmètre

Windows / Edge 158.0.4370.61 / Playwright. Bureau : 1440 × 1000. Mobile simulé : 390 × 844. Serveur HTTP local et ouverture directe file testés. Données exclusivement synthétiques de recette, identifiées comme telles ; aucun résultat candidat réel ou inventé présenté comme tel.

Build puis check exécutés depuis le projet mini-site : RÉUSSI. Le check vérifie les contrats historiques et V2 : onze rubriques, cartes, cinq chemins, ressources synchronisées, empreintes V1 et copie dans dist.

## Interactions navigateur

Preuve structurée : preuves-v2/resultats-navigateur.json. 20 contrôles réussis.

| Contrôle | Attendu | Observé | Statut |
| --- | --- | --- | --- |
| Navigation des onze rubriques et captures | Ordre exact, une section visible, contenus réels | 11 rubriques parcourues et capturées, focus H1 après navigation | RÉUSSI |
| Identifiants et schéma du formulaire | Tous les champs et contrôles présents une fois | 33 champs uniques, 8 contrôles | RÉUSSI |
| 24 vues et notes conservées | Texte exact S22 et navigation 1 à 24 | 24 titres, listes, notes vérifiés ; bornes Home/End opérationnelles | RÉUSSI |
| Projection et Échap | Projection lisible et sortie au clavier | Conforme aux assertions exécutées | RÉUSSI |
| Copie des six prompts | Presse-papiers identique au texte source | 6 textes copiés et relus | RÉUSSI |
| Flashcards au clavier | Question, réponse et explication consultables | 10 cartes ouvertes par Entrée | RÉUSSI |
| Quiz correction et reprise | 8 réponses expliquées puis remise à zéro | Conforme aux assertions exécutées | RÉUSSI |
| Carnet V1 réel repris dans V2 | Export V1 et stockage V1 lisibles sans migration | Export obtenu par clic dans V1, cinq champs repris par stockage dans V2 | RÉUSSI |
| Import V1, refus JSON invalide, annuler et remplacer | Aucune perte et remplacement uniquement après choix | Conforme aux assertions exécutées | RÉUSSI |
| Validation et Portfolio sauvegardés | Champs déplacés et checklist dans le même carnet | Checklist, retour, décision À COMPLÉTER et suite persistés après rechargement | RÉUSSI |
| Export JSON et ZIP depuis Portfolio | 7 pièces et réponses initiale/corrigée conservées | JSON et ZIP téléchargés ; ZIP à ouvrir par le contrôle Python indépendant | RÉUSSI |
| Cohérence de déclaration avant ZIP | Succès sans observation refusé | Conforme aux assertions exécutées | RÉUSSI |
| Stockage indisponible | Saisie conservée à l’écran et export JSON disponible | Conforme aux assertions exécutées | RÉUSSI |
| Sauvegarde locale illisible protégée | Pas d’écrasement et récupération du texte original | Conforme aux assertions exécutées | RÉUSSI |
| Conflit entre onglets | Pas d’écrasement silencieux du carnet | Conforme aux assertions exécutées | RÉUSSI |
| Ancienne ancre et liens ressources | atelier ouvre Méthode ; liens locaux répondent | 15 ressources V2 et quatre entrées de comparaison accessibles | RÉUSSI |
| Comparaison V1 et V2 | Version initiale identifiée et liens vers les deux versions | Conforme aux assertions exécutées | RÉUSSI |
| Mobile onze rubriques et formulaire | 390 px, menu, pas de débordement de page | Conforme aux assertions exécutées | RÉUSSI |
| Ouverture portable sans serveur | V2 onze rubriques, JSON et ZIP locaux ; V1 et comparaison accessibles | Conforme aux assertions exécutées | RÉUSSI |
| Aucune erreur JavaScript | Pas d’exception pendant les interactions | Conforme aux assertions exécutées | RÉUSSI |

## Contrôles complémentaires et ouverture indépendante des exports

| Contrôle | Observé | Statut |
| --- | --- | --- |
| 24 captures de vues S22 | 24 vues capturées, pas de débordement horizontal à 1440 px | RÉUSSI |
| Lien d’évitement et focus clavier visible | Tab cible Aller au contenu, contour visible, Entrée cible main | RÉUSSI |
| Guide et corrigé consultables | README après et guide complet ouverts, sources S22 présentes | RÉUSSI |
| Copie de secours | Presse-papiers refusé : texte sélectionné et consigne Ctrl+C/Cmd+C | RÉUSSI |
| Ouverture indépendante du ZIP dossier-V2-essai-technique.zip | CRC valides, 7 entrées exactes, Markdown UTF-8 lisibles ; aucune entrée projet/capture | RÉUSSI |
| Ouverture indépendante du ZIP portable.zip | CRC valides, 7 entrées exactes, Markdown UTF-8 lisibles ; aucune entrée projet/capture | RÉUSSI |
| Schéma carnet, 24 vues et supports PPTX/PDF/Word originaux | Empreintes identiques au commit 78d084f ; aucune modification du texte pédagogique des supports | RÉUSSI |

## Revue visuelle

Les onze rubriques ont été capturées et relues : bureau-accueil, presentation, methode, demonstration, carnet, prompts, flashcards, quiz, validation, portfolio et ressources. Les 24 vues ont été relues sur quatre planches (planche-vues-1 à 4) et leurs titres, points et notes contrôlés par comparaison aux sources. Les captures individuelles sont dans preuves-v2/vues/. Captures mobile, projection, V1 conservée et comparaison également produites.

Rendu conforme à la maquette H2 : palette S21, bandeau, navigation claire, cartes, panneau des traces et formulaire. Le cas fictif reste identifiable ; aucune affiche S21 présentée comme S22. La grille qualitative source garde ses six critères.

## Défauts rencontrés et corrections

- Recette du presse-papiers : Windows restitue CRLF ; le script compare après normalisation des fins de ligne, sans altérer les prompts.
- Recette export : deux boutons JSON distincts existent dans les rubriques ; le sélecteur de test cible désormais le bouton de Portfolio. Les champs ne sont pas dupliqués.
- Lien d’évitement : le routeur interceptait #contenu. Correction : le lien focalise main sans modifier la rubrique ; test Tab/Entrée et focus visible RÉUSSI.
- Libellé du groupe 6 : devenu Journal et limites après déplacement des champs de relecture et de suite. Contrôle ciblé RÉUSSI.

## Conservation et synchronisation

Schéma carnet, diapositives.json et supports PPTX/PDF/Word originaux ont des empreintes identiques à 78d084f. Les textes des vues n’ont donc pas nécessité une nouvelle révision des documents pédagogiques. Le README, NOTE-V2, le guide et la grille ont été copiés dans public/ressources avant build ; leur égalité source/copie est testée. NOTE-V2 documente la correspondance des rubriques et la différence entre édition pédagogique initiale et interface V2.

La V1 est figée depuis 78d084f dans public/v1, puis copiée dans dist/v1. Seuls ses deux HTML reçoivent un bandeau d’identification et un lien retour. Les ressources et scripts d’origine sont contrôlés par empreinte. Les deux versions partagent le stockage de carnet sur une même origine ; la page de comparaison l’indique.

## Relecture déléguée et limites

L’agent contenus_v2 a fourni des propositions et une critique pédagogique de la répartition ; le coordinateur a retenu les dix cartes adaptées et la grille source complète à six critères. La critique rappelle de distinguer version du support, réponse V2 du carnet et état des saisies. Cette relecture est fondée sur le contexte transmis, sans exécution indépendante du navigateur par l’agent.

Recette visuelle et fonctionnelle exécutée par le coordinateur. L’ouverture indépendante des ZIP utilise Python zipfile, distinct de l’implémentation JavaScript d’export. L’outil navigateur intégré a échoué lors de H2 ; Edge/Playwright a été utilisé. Appareil mobile physique : NON TESTÉ (émulation 390 px réalisée). Déploiement public V2 et contrôle HTTP distant V2 : NON RÉALISÉS à ce jalon. H3 du support : VALIDÉ par le pilote le 7 décembre 2026. La décision pédagogique sur chaque travail candidat reste à renseigner séparément.

Le rapport historique RAPPORT-VERIFICATION-S22.md et la recette H2 conservée dans RAPPORT-RECETTE-H2.md ne sont pas présentés comme des preuves de recette V2.

## Publication et contrôle distant — 7 décembre 2026

Commit de refonte fcd37db, correctif de portabilité 3fd67bd. Workflow 47893029209 : build et deploy RÉUSSIS. Preuve : https://github.com/elhisse-CLPrepas/atelier-seance-22-ln-ia/actions/runs/47893029209.

V2 principale, V1 sous /v1/, comparaison.html et ressources vérifiées sur le site public : sept contrôles RÉUSSIS. Résultats structurés dans preuves-v2/resultats-deploiement.json ; captures public-V2.png et public-comparaison.png. Le CSS V1 distant respecte exactement l’empreinte archivée.

Le premier workflow 47892722984 a échoué sur les fins de ligne Git de l’archive ; .gitattributes conserve les octets des archives sur Windows/Linux. Aucune assertion d’intégrité n’a été neutralisée. Votre autorisation H3 couvre cette correction et sa publication. La modification concurrente du prompt maître reste hors commit.
