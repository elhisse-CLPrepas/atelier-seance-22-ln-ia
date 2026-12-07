# Support formateur — Séance 22

## Manipuler dans l’atelier VS Code/Codex

**Version :** V1
**Statut :** VALIDÉ PAR LE PILOTE — CLÔTURE DU 15/08/2026
**Durée :** 90 à 120 minutes
**Projet de démonstration :** copie pédagogique fonctionnelle de la PWA du Module 05

## 1. Intention

Transformer VS Code et Codex en atelier de production piloté. Le candidat doit savoir ce que l’outil lit, ce qu’il propose, ce qu’il modifie et comment vérifier le résultat. La séance introduit également les premiers repères de Git, sans créer de dépôt distant.

La séance part de l’organisation préparée pendant la séance 21. Elle ne reconstruit pas l’arborescence : elle apprend à travailler dans cette arborescence selon une action limitée, observable et réversible.

### Entrée pédagogique validée

```text
COPIE-PEDAGOGIQUE-SEANCE-21-MODULE-05-BROUILLON/
├── 06-workflows/
│   ├── arborescence-projet.md
│   └── convention-nommage.md
├── 07-portfolio/
│   └── preuve-21-organisation.md
└── application PWA du Module 05
```

Avant la démonstration :

```text
[ ] la copie, et non la source sur D:, est ouverte dans VS Code
[ ] le serveur HTTP local est actif
[ ] la PWA de la copie est fonctionnelle
[ ] les fichiers autorisés et protégés sont annoncés
[ ] aucune installation d’extension n’est nécessaire pendant la séance
```

## 2. Objectifs observables

Le candidat peut :

- ouvrir la racine correcte du projet ;
- utiliser l’explorateur, la recherche, l’aperçu Markdown et le terminal ;
- donner à Codex un objectif, un contexte, des contraintes et un critère de fin ;
- demander un plan avant une tâche complexe ;
- lire les fichiers modifiés ;
- exécuter ou noter les tests ;
- lire `git status`, `git diff` et `git diff --staged` ;
- créer un commit local limité qu’il peut expliquer ;
- produire un rapport après action ;
- expliquer le rôle d’un fichier `AGENTS.md` lorsqu’il est utilisé.

## 3. Rôles

| Élément | Rôle | Ne garantit pas |
|---|---|---|
| VS Code | Afficher, rechercher et modifier les fichiers | La qualité du contenu |
| Terminal | Exécuter des commandes visibles | L’absence de risque |
| Codex | Inspecter, proposer, modifier et tester dans les permissions accordées | La validation métier ou humaine |
| `AGENTS.md` | Donner des règles durables adaptées au dépôt | Le remplacement de la relecture |
| Git | Suivre localement les changements et construire un historique | Une sauvegarde complète de tous les fichiers |
| GitHub | Héberger un dépôt distant et faciliter le suivi ou la collaboration | La validation du contenu ou l’autorisation de publication |

## 4. Message d’ouverture

```text
VS Code est l’espace de travail.
Codex est l’assistant de production.
Git conserve l’historique local du projet.
GitHub peut héberger une copie distante contrôlée.
Le candidat définit le résultat attendu.
Le contrôle transforme une proposition en livrable.
```

## 5. Déroulé conseillé

| Temps | Activité | Résultat |
|---:|---|---|
| 0–10 min | Vérifier le dossier support | Bonne racine ouverte |
| 10–25 min | Relire l’arborescence de la séance 21 et explorer VS Code | Repères visibles |
| 25–40 min | Lire la copie pédagogique avec Codex | Résumé factuel sans modification |
| 40–55 min | Construire une demande complète | Prompt cadré |
| 55–80 min | Réaliser une modification limitée | Diff compréhensible |
| 80–95 min | Tester et relire | Résultats observés |
| 95–105 min | Mettre à jour le journal | Décision tracée |
| 105–120 min | Produire la preuve | Preuve 22 prête |

## 6. Démonstration

Mission validée : améliorer le `README.md` de la copie pédagogique sans modifier le code, les données, les images, le manifeste ni le service worker du Module 05.

Périmètre de la démonstration :

```text
Fichier autorisé : README.md de la copie pédagogique
Fichiers protégés : index.html, offline.html, seance-20.html,
                     manifest.webmanifest, service-worker.js,
                     assets/, css/, data/, js/, supports/, tests/
Test avant modification : ouvrir la PWA par serveur HTTP local
Test après modification : recharger la PWA et vérifier les liens du README
Action distante et push : interdits pendant cette démonstration
Commit local : autorisé seulement après test, relecture du diff et accord du formateur
```

Prompt de démonstration :

```text
Objectif : clarifier le README de ce projet.
Contexte : travailler uniquement dans la copie pédagogique issue de la séance 21. Lire son arborescence, son README et les fichiers principaux.
Contraintes : modifier uniquement README.md ; ne modifier aucun code, donnée, image, manifeste ou service worker ; ne rien publier, déplacer ni supprimer.
Fini lorsque : le README explique fidèlement l’objectif, la structure, le lancement HTTP local, les tests réellement disponibles et les limites du projet.

Commence par un diagnostic et un plan. Attends mon accord avant modification.
```

Après accord :

1. appliquer un changement limité ;
2. lire le fichier modifié ;
3. afficher le résumé du diff ;
4. vérifier les liens et commandes ;
5. préparer puis relire le diff indexé ;
6. créer un commit local limité si le formateur l’autorise ;
7. produire le rapport après action.

Point d’arrêt obligatoire : si Codex propose de toucher un fichier autre que `README.md`, le candidat refuse l’action et demande un plan corrigé.

## 7. Anatomie d’une bonne demande

```text
OBJECTIF
Ce que je veux obtenir.

CONTEXTE
Les fichiers, exemples et contraintes du projet.

CONTRAINTES
Ce qui doit être conservé, interdit ou contrôlé.

FINI LORSQUE
Les critères vérifiables de réussite.
```

## 8. `AGENTS.md` pour le Module 06

Le fichier peut préciser :

- le rôle du projet ;
- les dossiers importants ;
- les commandes de test ;
- les conventions de nommage ;
- les fichiers protégés ;
- les actions distantes interdites ;
- les critères de fin.

Le fichier doit rester court et exact. Une règle vague n’aide pas le candidat.

## 9. Git local dans l’atelier

Si Git est installé :

```bash
git --version
git status
git diff -- README.md
```

Si aucun dépôt n’existe, le candidat n’exécute `git init` qu’après confirmation de la racine et contrôle d’un éventuel dépôt parent.

Après validation de la modification :

```bash
git add README.md
git status --short
git diff --staged
git commit -m "docs: clarifier la présentation du projet"
git log --oneline -n 3
git status
```

Le candidat note les résultats observés et explique le commit. Aucun remote, push ou dépôt GitHub n’est requis pour réussir la séance 22.

## 10. Erreurs fréquentes

- ouvrir un sous-dossier au lieu de la racine ;
- demander « améliore tout » sans critère ;
- laisser l’outil inventer le contenu métier ;
- accepter un changement sans lire le diff ;
- déclarer un test réussi sans résultat ;
- donner trop de permissions ;
- exécuter deux assistants sur les mêmes fichiers en même temps ;
- transformer `AGENTS.md` en document trop long.

## 11. Contrôle de fin

Le candidat doit montrer :

- la racine ouverte ;
- le prompt cadré ;
- le plan proposé ;
- le changement limité ;
- le contrôle du fichier ou du diff ;
- le résultat du test ;
- le diff indexé relu ;
- le commit local ou le statut `NON TESTÉ` avec sa cause ;
- le journal de décisions ;
- la preuve 22.

Le fonctionnement de la PWA avant et après la modification documentaire doit être renseigné comme `RÉUSSI`, `ÉCHEC` ou `NON TESTÉ`. Un simple affichage sans observation ne suffit pas à déclarer le test réussi.

## 12. Scénario de continuité en cas de difficulté technique

Si Codex ou sa WebView ne démarre pas :

1. conserver la copie et ne modifier aucun fichier dans l’urgence ;
2. montrer le prompt et le plan préparés ;
3. réaliser manuellement la lecture du README dans VS Code ;
4. consigner le test comme `NON EXÉCUTÉ AVEC CODEX` ;
5. poursuivre la démonstration du cycle de contrôle sans inventer de résultat.

Ce scénario maintient l’objectif pédagogique même si l’assistant est momentanément indisponible.

## 13. Source officielle à consulter

- Bonnes pratiques Codex : https://learn.chatgpt.com/guides/best-practices

## 14. Préparation de la séance 23

Partir du dépôt local contrôlé pendant la séance 22. Vérifier l’absence de secrets et de données personnelles. La séance 23 ajoutera le remote, le push et la vérification distante après autorisation du pilote.

