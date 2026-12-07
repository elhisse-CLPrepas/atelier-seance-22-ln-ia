# Atelier S22 — LN-IA

## Manipuler dans l’atelier VS Code / Codex

Challenge 100 Jours, Automne 2026

Module 06 — Organisation, workflows et atelier numérique

Semaine 11 — Lundi 7 décembre 2026

Prof. Abderrahman EL HISSE — LAB-NUMÉRIQUE-IA

Version 1.0, préparée le 7 décembre 2026. Support à relire par le formateur. Durée : 90 minutes de socle et 30 minutes d’approfondissement facultatif. L’horaire de début n’est pas fixé dans les sources reprises.

## Ouvrir le pack

1. Décompressez le ZIP entier.
2. Ouvrez COMMENCER-ICI.html dans Chrome, Edge ou Firefox.
3. Choisissez Présentation pour projeter les 24 vues, ou Atelier guidé pour pratiquer.
4. Utilisez Mon dossier pour conserver la demande, la réponse initiale, la correction et les résultats.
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

## Publication GitHub Pages

Site : https://elhisse-clprepas.github.io/atelier-seance-22-ln-ia/

Rubriques : Vue d’ensemble, Présentation, Atelier guidé, Prompts, Mon dossier,
Vérifier mes repères et Ressources.

Le workflow `.github/workflows/pages.yml` construit et contrôle le mini-site
avant chaque publication depuis `main`. Seul `mini-site/dist` est déployé.
Le carnet reste local au navigateur. Le pack conserve son statut V1.0 à relire.
