# Atelier S22 — LN-IA — Mini-site V2

PROJET DE README — version cible non encore réalisée. Statut actuel : cadrage H1 à valider.

## Manipuler dans l’atelier VS Code / Codex

Challenge 100 Jours, automne 2026 — Module 06 — lundi 7 décembre 2026, horaire à préciser. Socle : 90 minutes ; approfondissement facultatif : 30 minutes.

Le support V2 reprend le style et la structure S21 tout en conservant le contenu S22. La production du support peut modifier son interface et sa documentation. Les futurs participants améliorent uniquement README.md de leur copie pédagogique ; leurs projets personnels ne sont pas modifiés par cette refonte.

## Onze rubriques cibles

Accueil ; Présentation ; Méthode ; Démonstration ; Carnet d’essai ; Prompts ; Flashcards ; Quiz ; Validation ; Portfolio ; Ressources.

Présentation conserve les 24 vues et leurs notes. Méthode reprend le parcours guidé ; Démonstration présente le cas fictif et son avant/après ; Carnet d’essai conserve le carnet S22. Les flashcards servent à réviser, la validation appartient au relecteur humain et le portfolio prépare la preuve 22.

## Ouvrir et maintenir

Site actuellement publié : https://elhisse-clprepas.github.io/atelier-seance-22-ln-ia/ (V1 tant que la V2 n’est pas déployée).

Version portable cible : mini-site/dist/ouvrir-sans-installation.html, à conserver avec ses ressources. Sources : mini-site/src. Depuis mini-site, avec Node.js 22.12 ou plus récent :

```bash
npm ci
npm run dev
npm run build
npm run check
```

Copier les documents modifiés dans mini-site/public/ressources avant construction. Toute modification du texte des vues implique la synchronisation du PowerPoint et du PDF. Le workflow Pages publie dist après les contrôles lors d’un envoi sur main ; la refonte V2 demande une instruction distincte avant commit, push ou déploiement.

## Carnet et traces

La version du support devient V2 ; le format du carnet reste S22 V1 pour reprendre les sauvegardes existantes. Le stockage dépend du navigateur : télécharger aussi le JSON. Conserver demande, réponse initiale, correction, réponse finale et observations réelles.

L’export comprend quatre pièces dans 06-workflows : dossier-atelier-vscode-codex.md, prompt-et-reponse-S22.md, journal-decisions.md, rapport-apres-action-S22.md ; et 07-portfolio/preuve-22-atelier-numerique.md. Il ajoute carnet-S22.json et un guide, sans projet ni captures.

Tests : RÉUSSI / ÉCHEC / NON TESTÉ. Commit : RÉALISÉ / NON RÉALISÉ / BLOQUÉ. Ni quiz ni export ne valent validation pédagogique.

## Continuité et pilotage

S21 : organiser ; S22 : piloter une action jusqu’au commit local ; S23, 11 décembre : approfondir Git/GitHub ; S24, 14 décembre : formaliser workflow et preuves. Le distant reste un prolongement du socle candidat.

Sources : 06-references/SOURCES-ET-DECISIONS.md. Cas fictif : 05-demonstration/GUIDE-DEMO.md. Pilotage V2 : production-refonte-S22/suivi, avec décisions H1, H2 et H3 et rapport de recette propre à cette édition.
