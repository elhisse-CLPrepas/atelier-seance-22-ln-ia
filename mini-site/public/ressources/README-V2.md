# Atelier S22 — LN-IA — Mini-site V2

## Manipuler dans l’atelier VS Code / Codex

Challenge 100 Jours, Automne 2026

Module 06 — Organisation, workflows et atelier numérique

Semaine 11 — Lundi 7 décembre 2026

Prof. Abderrahman EL HISSE — LAB-NUMÉRIQUE-IA

Version 2.0 du mini-site, préparée le 7 décembre 2026. Refonte du support validée par le pilote à H3 le 7 décembre 2026 ; décision pédagogique réservée au relecteur humain. Durée : 90 minutes de socle et 30 minutes d’approfondissement facultatif. L’horaire de début n’est pas fixé dans les sources reprises.

## Ouvrir le pack

1. Décompressez le ZIP entier.
2. Ouvrez COMMENCER-ICI.html dans Chrome, Edge ou Firefox.
3. Choisissez Présentation pour projeter les 24 vues, ou Méthode et Démonstration pour pratiquer.
4. Utilisez Carnet d’essai pour conserver la demande, la réponse initiale, la correction et les résultats.
5. Exportez votre dossier ZIP puis ouvrez-le pour relire les fichiers.

Le mini-site de séance fonctionne en local sans installation après extraction. Son entrée directe est `mini-site/dist/ouvrir-sans-installation.html`. Conservez le dossier complet pour accéder aux documents et au logo.

Le projet de démonstration est distinct du mini-site de formation. Son lancement par serveur HTTP local est expliqué dans [GUIDE-DEMO.md](05-demonstration/GUIDE-DEMO.md).

## Résultat attendu

Vous clarifiez uniquement README.md d’une copie de votre projet préparée en S21. Vous conservez un état initial, relisez le plan, vérifiez les changements, examinez tout l’index Git et créez un commit local autorisé. Vous documentez ce qui a été fait et ce qui reste à faire.

Le socle aboutit à ces pièces :

- README.md amélioré dans votre copie de projet.
- `06-workflows/dossier-atelier-vscode-codex.md`.
- `06-workflows/prompt-et-reponse-S22.md`.
- `06-workflows/journal-decisions.md`.
- `06-workflows/rapport-apres-action-S22.md`.
- `07-portfolio/preuve-22-atelier-numerique.md`.

Le dossier exporté par le carnet contient les cinq pièces de suivi, la sauvegarde JSON et un guide de reprise. Il ne contient pas le code de votre projet ni vos captures. Ces traces restent à joindre depuis votre propre travail.

## Contenu du pack

| Dossier | Utilisation |
| --- | --- |
| 01-presentation | PowerPoint modifiable, PDF et contenu de la présentation |
| 02-formateur | Conducteur en Word, PDF et Markdown, corrigé d’exercice |
| 03-candidat | Fiche en Word, PDF et Markdown, grille qualitative et modèles |
| 04-prompts | Prompts 22-A à 22-F et prompt maître |
| 05-demonstration | Cas fictif de remplacement, README avant/après, procédure et contrôleur |
| 06-references | Sources et choix pédagogiques |
| mini-site | Source Vite, version prête à ouvrir, ressources et contrôles |

## Utiliser le carnet

La sauvegarde automatique dépend du stockage autorisé par votre navigateur. Le message de la page indique son état. Téléchargez le JSON pendant le travail pour conserver une copie indépendante.

Le bouton Importer un JSON reprend un carnet S22 de même version. Si une saisie existe, vous choisissez de la conserver ou de la remplacer. Un JSON incorrect est refusé sans remplacer la saisie.

Les statuts de test sont RÉUSSI, ÉCHEC et NON TESTÉ. Une validation pédagogique ne résulte ni du quiz ni de l’export. Le relecteur renseigne sa décision après examen des traces.

## Reprendre le mini-site dans VS Code

Ouvrez le dossier `mini-site` contenant package.json. Utilisez Node.js 22.12 ou plus récent, compatible avec la version de Vite fixée par le projet.

```bash
npm ci
npm run dev
```

Ouvrez l’adresse locale affichée. Pour vérifier et construire :

```bash
npm run build
npm run check
npm run preview
```

Le build produit `dist/index.html` pour serveur statique et `dist/ouvrir-sans-installation.html` pour ouverture directe. Le script de contrôle examine le carnet, les exports et les ressources locales. Les ressources des dossiers pédagogiques sont copiées dans `mini-site/public/ressources` afin que le mini-site reste autonome.

Après une révision des supports, recopiez les fichiers concernés dans `mini-site/public/ressources`, reconstruisez et vérifiez les liens. Le texte des vues est dans `mini-site/src/diapositives.json`. Toute révision de ce texte doit aussi être reportée dans le PowerPoint et le PDF.

## Parcours de remplacement

Si vous n’avez pas votre copie S21, utilisez `05-demonstration/projet-exercice`. Ce cas est fictif et n’est pas la PWA originale du Module 05.

Si Codex est indisponible, appliquez la démarche manuellement et consignez NON EXÉCUTÉ AVEC CODEX. Si Git est indisponible, conservez l’avant et l’après puis renseignez NON RÉALISÉ pour le commit. Le socle est alors à compléter pour sa partie Git.

## Relais

S23, vendredi 11 décembre 2026 : approfondir Git et GitHub dans le périmètre prévu.

S24, lundi 14 décembre 2026 : formaliser le workflow, le README et les preuves.

Les horaires restent à préciser. Le calendrier est repris du relais S21 de décembre.

[Sources et décisions](06-references/SOURCES-ET-DECISIONS.md)

[Rapport de vérification du pack](RAPPORT-VERIFICATION-S22.md)

## Production du support et exercice candidat

La refonte du support concerne son interface, sa navigation, ses ressources et ses contrôles. Elle est distincte de l’exercice des participants, qui reste limité au README de leur propre copie pédagogique. Aucun projet personnel n’est modifié par la production du support.

## Onze rubriques

Accueil ; Présentation ; Méthode ; Démonstration ; Carnet d’essai ; Prompts ; Flashcards ; Quiz ; Validation ; Portfolio ; Ressources.

Méthode reprend le parcours de l’ancien Atelier guidé. Démonstration expose le cas fictif et son guide. Mon dossier devient Carnet d’essai ; la checklist et la décision humaine sont dans Validation, la préparation des cinq traces dans Portfolio. L’ancienne ancre `#atelier` reste compatible. Les 24 vues, leurs notes et les six prompts 22-A à 22-F sont conservés.

La version du mini-site est V2 ; le schéma JSON du carnet reste V1 et sa clé de stockage reste `ln-ia-s22-carnet-v1`. Les sauvegardes existantes sont reprises sans migration de format. Les champs ne sont pas dupliqués entre les rubriques.

## Versions et GitHub Pages

Organisation demandée : **V2 — Atelier complet** à l’adresse principale ; **V1 — Version initiale** dans `/v1/`.

- V2 : https://elhisse-clprepas.github.io/atelier-seance-22-ln-ia/
- V1 : https://elhisse-clprepas.github.io/atelier-seance-22-ln-ia/v1/
- Comparaison : https://elhisse-clprepas.github.io/atelier-seance-22-ln-ia/comparaison.html

H3 est validé et la publication est autorisée par le pilote le 7 décembre 2026. Le déploiement est assuré par GitHub Actions ; son résultat effectif est vérifiable dans les Actions du dépôt et dans la livraison V2.

La V1 est figée depuis le commit publié `78d084f2bfe9ae8db75cb6e7a0e81eb0050db9b7`, dans `mini-site/public/v1`. Son contenu applicatif et ses ressources sont conservés ; ses deux entrées portent un bandeau de version et un lien vers V2. Le manifeste `ARCHIVE.json` consigne la source et les empreintes d’origine. Ne pas régénérer la V1 à partir de la V2.

Les versions partagent le stockage du carnet sur une même origine de navigateur. Télécharger le JSON avant une comparaison ; les protections contre les conflits entre onglets restent actives. Déplacer l’URL du site vers un autre domaine ne transfère pas le stockage : utiliser l’import JSON.

Le workflow `.github/workflows/pages.yml` construit et contrôle le mini-site avant chaque publication depuis `main`. Il publie `mini-site/dist`, qui contient aussi la V1 et la page de comparaison. L’accord H2 porte sur le style ; H3 porte sur la livraison intégrée. Aucun résultat candidat ni validation humaine n’est inventé.

## Documents et recette V2

Les supports PowerPoint, PDF et Word conservent le contenu pédagogique S22 original. Les textes des 24 vues restent inchangés, y compris leur mention d’édition initiale. La [note V2](NOTE-V2.md) explique la correspondance des rubriques et les versions ; sa copie est disponible dans Ressources avec le README V2. Les changements de texte des vues demanderaient aussi une révision du PowerPoint et du PDF.

L’entrée locale reste `COMMENCER-ICI.html`. Après construction : V2 dans `mini-site/dist/ouvrir-sans-installation.html`, V1 dans `mini-site/dist/v1/ouvrir-sans-installation.html`, comparaison dans `mini-site/dist/comparaison.html`. Conserver les dossiers complets.

Le pilotage, les décisions H1/H2/H3, les captures et les résultats de recette sont dans `production-refonte-S22/suivi/`. Une recette technique n’est pas une validation pédagogique.

Le manifeste `MANIFESTE-S22-V2.json` décrit les empreintes du livrable V2 local. `MANIFESTE-S22.json` et `RAPPORT-VERIFICATION-S22.md` restent les documents historiques de la V1.
