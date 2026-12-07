# Instructions aux candidats — Production de la refonte S22

Version du 7 décembre 2026 · LN-IA · À valider par le pilote humain.

## 1. Votre mission

Transformer le support interactif de l’atelier S22 « Manipuler dans l’atelier VS Code / Codex » en reprenant le style et la structure de S21. Vous travaillez ici comme équipe de production du support de formation. Les futurs participants de S22 continueront, eux, à améliorer uniquement le README de leur copie pédagogique : ces deux périmètres doivent rester distincts.

Le présent dossier contient trois documents de pilotage. Leur création ne signifie pas que la refonte est déjà exécutée ou validée.

## 2. Dossiers et documents de référence

La racine commune est `D:\ATELIERS-Challenge-100-AUTOMNE\ATELIERS-MODULE-06`.

- Modèle de style et de structure, à consulter sans le modifier : `atelier-seance-21-ln-ia/`.
- Support à transformer : `atelier-seance-22-ln-ia/` ; application dans `mini-site/`.
- Consignes de production : [AGENTS.md](AGENTS.md).
- Déroulement à donner à l’agent coordinateur : [02-PROMPT-MAITRE-PRODUCTION.md](02-PROMPT-MAITRE-PRODUCTION.md).
- Sources pédagogiques : README S22, `06-references/SOURCES-ET-DECISIONS.md`, `01-presentation/`, `02-formateur/`, `03-candidat/`, `04-prompts/` et `05-demonstration/`.

Les références historiques restent conservées. Ne copiez pas le contenu pédagogique S21 à la place du contenu S22.

## 3. Les 11 rubriques obligatoires

Conserver les intitulés et l’ordre issus de `atelier-seance-21-ln-ia/src/pages.js`.

| Ordre | Rubrique | Contenu attendu pour S22 |
| --- | --- | --- |
| 1 | Accueil | Identité S22, objectif, prérequis, durée, livrables et accès au parcours. |
| 2 | Présentation | Les 24 vues S22, navigation, projection et notes formateur. |
| 3 | Méthode | Lire, cadrer, faire relire le plan, appliquer, tester, contrôler le commit, documenter. |
| 4 | Démonstration | Cas fictif existant, README avant/après et guide reproductible. |
| 5 | Carnet d’essai | Champs S22 existants, sauvegarde, import JSON et export des traces. |
| 6 | Prompts | Prompts 22-A à 22-F et prompt maître pédagogique existant. |
| 7 | Flashcards | Cartes S22 avec question, réponse et explication reliées aux objectifs. |
| 8 | Quiz | Situations S22, réponses expliquées et reprise du quiz. |
| 9 | Validation | Checklist et grille qualitative ; décision pédagogique humaine. |
| 10 | Portfolio | Construction de la preuve 22, liens aux cinq traces et limites explicites. |
| 11 | Ressources | Documents, modèles, affiches disponibles, sources et téléchargements. |

Les rubriques Flashcards, Validation et Portfolio doivent apporter un usage réel. Un titre ou un renvoi vide ne suffit pas. Répartir l’actuel Atelier guidé entre Méthode et Démonstration ; reprendre Mon dossier dans Carnet d’essai. Préserver les anciens liens utiles par des redirections internes adaptées.

## 4. Style à reprendre

Reprendre les composants observés dans `S21/src/style.css` et `S21/src/pages.js` : bandeau d’identité, navigation latérale, accueil avec grand titre et panneau des livrables, cartes, boutons, tableaux, notes et pied de page. Les chemins `S21/` désignent ici le dossier `atelier-seance-21-ln-ia/`.

Utiliser comme références : bleu nuit `#0b1933`, or `#efc879`, fond papier `#f7f5ef`, texte `#14243c`, police Segoe UI avec polices système de secours. Conserver le logo LN-IA disponible et sélectionner des visuels cohérents avec S22. Vérifier la lisibilité en projection, le focus clavier et l’affichage mobile. Ne pas afficher une affiche S21 comme couverture S22.

## 5. Organisation semi-automatique

L’humain fixe les choix pédagogiques et accepte les étapes ; le coordinateur organise les missions, intègre les résultats et contrôle les preuves. Les agents délégués reçoivent un périmètre précis. Vous relisez leurs propositions avant validation.

| Jalon | Ce que vous examinez | Décision attendue |
| --- | --- | --- |
| H1 — Cadrage | Audit, correspondance des rubriques, périmètre, plan et retour possible. | Valider ou demander une correction avant modification du support. |
| H2 — Maquette | Accueil, navigation des 11 rubriques, une vue et un formulaire représentatifs. | Valider le style ou le corriger avant généralisation. |
| H3 — Recette | Version intégrée, résultats de contrôle, exports et écarts éventuels. | Accepter, demander une correction ou refuser la livraison. |

Une demande de correction relance le travail concerné ; elle ne vaut pas acceptation. L’absence de réponse ne vaut jamais accord. Après un accord explicite, l’équipe poursuit les tâches autorisées sans redemander l’accord à chaque fichier.

## 6. Ce qui doit rester fiable

Conserver 90 minutes de socle et 30 minutes facultatives, la continuité S21 → S22 → S23 → S24, la séance du lundi 7 décembre 2026 et « horaire à préciser ». Maintenir la mission pédagogique README seul et le commit local contrôlé ; aucune publication distante ne fait partie du socle.

Préserver la demande, la réponse initiale, la correction, les tests et les décisions dans le carnet. Les cinq traces restent :

- `06-workflows/dossier-atelier-vscode-codex.md` ;
- `06-workflows/prompt-et-reponse-S22.md` ;
- `06-workflows/journal-decisions.md` ;
- `06-workflows/rapport-apres-action-S22.md` ;
- `07-portfolio/preuve-22-atelier-numerique.md`.

Le ZIP du carnet ne contient pas le projet candidat ni ses captures. Ne pas prétendre qu’un export ou un quiz valide pédagogiquement le travail. Distinguer RÉUSSI, ÉCHEC et NON TESTÉ ; pour le commit, distinguer RÉALISÉ, NON RÉALISÉ et BLOQUÉ.

## 7. Livraison et vérification

La production attendue comprend les sources S22 révisées, la version portable, les ressources synchronisées, un rapport de recette et le journal des décisions. Tout changement de texte des vues doit être répercuté dans les supports PowerPoint et PDF ; si cela est impossible, déclarer l’écart et laisser la livraison à compléter.

Depuis `atelier-seance-22-ln-ia/mini-site/`, utiliser les scripts existants :

```powershell
npm run build
npm run check
```

Si les dépendances manquent, utiliser `npm ci` à partir du verrou existant, avec les permissions nécessaires. Contrôler également l’ouverture directe de `dist/ouvrir-sans-installation.html`, la navigation des 11 rubriques, les 24 vues, les téléchargements, le carnet, le JSON et le contenu réel du ZIP. Vérifier un affichage de projection et un affichage mobile. Consigner les résultats observés ; les contrôles non exécutés restent NON TESTÉS.

## 8. Votre rôle jusqu’à la fin

Conservez un exemplaire de départ, lisez les propositions, essayez les fonctions, signalez les écarts et renseignez vos décisions. Aucun agent ne signe votre validation. La production ne se termine qu’avec une livraison examinable et une décision humaine consignée ; en cas d’empêchement, elle reste à compléter avec une procédure de reprise.
