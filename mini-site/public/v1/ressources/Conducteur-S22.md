# Conducteur formateur S22
## Piloter une petite amélioration dans VS Code et Codex

Module 06, semaine 11, séance 22
Lundi 7 décembre 2026, horaire à préciser
Abderrahman EL HISSE, LAB-NUMÉRIQUE-IA
Adaptation Automne 2026, version 1.0, à relire

Le candidat améliore le README d’une copie pédagogique, contrôle les changements puis crée un commit local limité. Il conserve la demande, le plan, les résultats observés et sa décision.

La séance part des pièces S21 : inventaire, arborescence proposée, convention de nommage et preuve d’organisation. Elle utilise la copie de travail issue de S21. Si cette copie manque, le projet de secours est disponible dans `05-demonstration/projet-exercice/README.md`.

### Capacités observables
- Ouvrir et expliquer la racine du projet.
- Distinguer VS Code, Codex, le terminal et Git.
- Donner un objectif, un contexte, des contraintes et une définition de fini.
- Contrôler une modification de README à partir des sources du projet.
- Vérifier un résultat, relire le diff et expliquer un commit local.
- Rédiger une preuve qui distingue faits, hypothèses et tests non exécutés.

### Cadre de la séance
| Point | Choix pour S22 |
| --- | --- |
| Public | Candidats du Challenge ayant préparé S21 ou utilisant la copie de secours |
| Durée | Socle de 90 minutes, extension possible de 30 minutes |
| Fichier du projet modifiable | README.md uniquement |
| Traces pédagogiques | Fichiers du kit candidat, séparés du projet de démonstration |
| Validation | Relecture du candidat puis décision du formateur à renseigner |
| Résultat Git | Statut du commit : RÉALISÉ, NON RÉALISÉ ou BLOQUÉ, avec cause et reprise si nécessaire |

Principe LN-IA : L’IA propose. L’humain contrôle. LN-IA valide.

<!-- pagebreak -->
## 1. Préparer le poste et la copie

### Avant l’entrée des candidats
1. Ouvrir une copie du projet S21 ou le projet de secours. Afficher son chemin complet.
2. Garder le dossier source à part. Conserver les travaux déjà présents et leur historique.
3. Ouvrir le README, le point d’entrée et les consignes du projet. Lire `AGENTS.md` s’il existe.
4. Vérifier la disponibilité de l’éditeur, de Codex, du terminal et de Git.
5. Tester le lancement local réellement documenté. Pour le secours statique, suivre `05-demonstration/GUIDE-DEMO.md` et la commande exacte donnée page 5.
6. Préparer le kit candidat dans un dossier distinct. Les traces ne font pas partie de la modification du projet.

### Établir l’état Git avant toute modification
```bash
git --version
git rev-parse --show-toplevel
git status --short
git diff --name-only
git diff --staged --name-only
git ls-files --error-unmatch README.md
```

Lire les résultats. Un dépôt parent peut englober la copie. Si la racine retournée n’est pas la racine attendue, arrêter la préparation et choisir une copie isolée. Si un index contient des changements étrangers à l’exercice, les préserver. Ne pas les désindexer pour faire de la place.

### Si le README est non suivi
[La documentation Git diff](https://git-scm.com/docs/git-diff) décrit les comparaisons entre fichiers suivis, index et commits. `git diff` ne montre pas le contenu d’un fichier non suivi. Dans une nouvelle copie isolée et après vérification de l’index, établir un premier commit du README inchangé. Il devient la référence avant amélioration. Son identifiant est distinct du commit S22.

Si cette référence Git n’est pas possible, conserver une copie datée du README avant modification dans les traces pédagogiques. Utiliser la comparaison de fichiers dans VS Code. La preuve indique que la comparaison Git avant/après n’a pas été réalisée.

Ne lancer `git init` que dans une copie confirmée hors de tout dépôt parent. Ne pas modifier l’identité Git globale. Si l’identité manque, le candidat la renseigne localement avec le formateur ou indique le commit BLOQUÉ avec sa cause.

<!-- pagebreak -->
## 2. Animer le socle de 90 minutes

| Minutes | Activité | Production observable |
| --- | --- | --- |
| 0 à 10 | Reprendre S21, confirmer la racine et la référence | Copie et état initial montrés |
| 10 à 25 | Démontrer la lecture dans VS Code et Codex | Faits et hypothèses séparés |
| 25 à 40 | Cadrer la mission et relire le plan 22-B | Mission limitée et plan approuvé |
| 40 à 60 | Modifier avec 22-C puis tester | README amélioré et observations |
| 60 à 75 | Relire le diff, l’index et créer le commit local | Périmètre et identifiant relevés |
| 75 à 90 | Produire la preuve, relire et préparer le relais | Traces remplies, limites et suite |

### Ouverture proposée
« Vous avez organisé votre copie en S21. Aujourd’hui vous allez conduire une seule amélioration jusqu’à une version que vous pouvez expliquer. Montrez d’abord où vous travaillez et ce que vous avez le droit de modifier. »

### Répartir les rôles en binôme
Le pilote saisit les instructions et choisit les actions. Le contrôleur suit le périmètre, relève les preuves et demande une explication. Inverser les rôles après la lecture du plan. Un seul assistant modifie le projet à la fois.

### Questions à poser pendant les gestes
- Quelle observation permet d’affirmer que vous êtes dans la bonne copie ?
- Que sait réellement Codex sur ce projet ?
- Quel résultat montrera que le README est plus utile ?
- Quelle différence refusez-vous et pour quelle raison ?
- Où retrouvez-vous la preuve du test annoncé ?

Les minutes sont un repère d’animation. Si le démarrage dépasse dix minutes, passer au parcours de secours de la page 7 puis revenir à la compétence visée.

<!-- pagebreak -->
## 3. Conduire la démonstration

### Mission commune
Clarifier le README pour qu’un autre candidat comprenne l’objectif, les fichiers utiles, le lancement local, les contrôles possibles et les limites du projet. Chaque affirmation doit venir d’un fichier lu ou d’un essai réalisé.

### Périmètre à afficher
Dans le projet, seul `README.md` est modifiable. Le code, les données, les images, les fichiers de configuration, les tests, le manifeste et le service worker sont protégés. Le rapport et la preuve sont remplis séparément dans le kit candidat.

### Démonstration en cinq gestes
1. Lire le projet sans rien modifier avec le prompt 22-A. Faire repérer une hypothèse et sa source manquante.
2. Remplir dossier-atelier-vscode-codex.md. Proposer le plan avec 22-B. Examiner chaque fichier concerné et chaque test.
3. Donner l’accord de modification pour le plan retenu. Utiliser 22-C. Si un autre fichier apparaît, arrêter et demander un plan corrigé.
4. Afficher le README en aperçu puis son diff. Vérifier les liens et les commandes. Rejouer le fonctionnement témoin de l’application.
5. Énoncer la décision : conserver, corriger ou revenir à la référence. Préparer ensuite le commit avec 22-F.

### Exemple de demande
```text
OBJECTIF : rendre le README utilisable par un autre candidat.
CONTEXTE : copie pédagogique ouverte, pièces S21 disponibles.
CONTRAINTES : modifier seulement README.md. Lire les fichiers
utiles sans changer le code ni inventer de fonctionnalités.
FINI LORSQUE : objectif, structure, lancement, tests disponibles
et limites sont vérifiables à partir du projet et des essais.
Commence par le diagnostic et le plan. Attends mon accord.
```

### Point de vigilance pédagogique
Une description soignée ne prouve ni l’installation d’une PWA ni son fonctionnement hors connexion. Si ces propriétés ne sont pas testées, le README doit les présenter comme limites ou contrôles à réaliser.

<!-- pagebreak -->
## 4. Tester et contrôler le README

### Contrôles attendus
| Contrôle | Attendu | Trace à conserver |
| --- | --- | --- |
| Fidélité | Les fichiers et fonctions cités existent | Chemin ou passage source |
| Lancement | Une commande documentée ouvre la copie attendue | Commande, adresse et observation |
| Liens | Les liens locaux pointent vers des fichiers existants | Lien essayé et destination observée |
| Application témoin | Le même geste fonctionne avant et après | Résultats avant et après |
| Périmètre | Seul README.md change dans le projet | Diff et liste de fichiers |
| Contenu | Les limites sont explicites | Passage du README relu |

Dans le secours « Mon atelier numérique », vérifier les trois habitudes nommer, relire et prouver. Cliquer sur « Afficher un conseil » puis masquer le conseil. Depuis la racine du secours, lancer `py -m http.server 8000 --bind 127.0.0.1` ou remplacer `py` par `python`. Ouvrir `http://127.0.0.1:8000`. Répéter le geste après la correction du README. Ce site n’est pas présenté comme une PWA. Pour la copie S21, conserver son propre scénario de test.

### Statuts à utiliser
| Statut | Quand l’écrire |
| --- | --- |
| RÉUSSI | Le test a été exécuté et le résultat observé correspond à l’attendu |
| ÉCHEC | Le test a été exécuté et montre un écart |
| NON TESTÉ | Le test n’a pas été exécuté, avec sa cause et la reprise prévue |

Un retour d’outil disant « terminé » ne suffit pas. Demander ce qui a été exécuté, ce qui est visible et ce qui reste à contrôler. Ne jamais remplir les résultats à l’avance dans la fiche candidat.

### Faire corriger un écart
Exemple pédagogique : le README annonce « fonctionne hors connexion », alors que seule une ouverture HTTP a été observée. Faire préciser le test manquant ou retirer cette promesse. Le changement porte sur le texte. Il ne doit pas déclencher une modification du service worker.

### Avant de passer à Git
Le candidat explique une différence utile, montre un contrôle réalisé et signale les limites. Le formateur tranche la poursuite selon les résultats réels.

<!-- pagebreak -->
## 5. Créer un commit local contrôlé

### Lire l’ensemble de l’index
L’index est la zone qui prépare le prochain commit. [Git commit](https://git-scm.com/docs/git-commit) enregistre normalement le contenu préparé dans cet index. Filtrer seulement le diff du README peut cacher des changements d’un autre travail.

```bash
git rev-parse --show-toplevel
git status --short
git diff -- README.md
git diff --staged
```

Si le dernier résultat contient des changements étrangers à S22, arrêter cette étape. Les préserver et reprendre dans une copie isolée avec le formateur. Ne pas utiliser une désindexation globale, une restauration globale ou un commit pour absorber ces changements.

### Préparer le seul fichier autorisé
```bash
git add -- README.md
git status --short
git diff --staged
```

Lire ce diff global jusqu’à la fin. Vérifier que seul README.md est indexé et que son contenu correspond au plan et aux contrôles. Le candidat propose un message décrivant une intention. Le formateur donne l’accord du commit.

```bash
git commit -m "docs: clarifier le README de l'atelier"
git log -1 --oneline
git show --stat --oneline HEAD
git status --short
```

### Expliquer l’état final
Un dépôt peut encore afficher des fichiers non suivis sans invalider le commit limité. Le candidat distingue ses propres changements des fichiers déjà présents. Il ne doit pas faire disparaître un état incompris pour obtenir un écran vide.

Noter l’identifiant, le message et le périmètre du commit. Son statut est RÉALISÉ quand il existe, NON RÉALISÉ quand il n’a pas été tenté, ou BLOQUÉ si un empêchement subsiste. Si la commande échoue ou Git est absent, conserver la cause et la reprise prévue. Les statuts RÉUSSI, ÉCHEC et NON TESTÉ restent réservés aux tests.

Le socle S22 s’arrête ici. Le remote, le push et la vérification distante sont abordés en S23. Aucun envoi GitHub n’est nécessaire pour cette séance.

<!-- pagebreak -->
## 6. Prévoir les difficultés et l’extension

| Situation | Action praticable | Ce que la preuve doit dire |
| --- | --- | --- |
| Codex absent ou ne démarre pas | Lire, planifier puis corriger manuellement dans VS Code | Assistant NON EXÉCUTÉ AVEC CODEX, tests avec leur statut réel |
| Git absent | Conserver le README avant/après et utiliser la comparaison VS Code | Commit BLOQUÉ, cause, preuve partielle et reprise prévue |
| Copie S21 manquante | Ouvrir le projet de secours fourni | Support de secours utilisé, sans prétendre avoir repris la PWA S21 |
| Serveur indisponible | Vérifier les fichiers et liens localement, préparer la reprise HTTP | Test navigateur HTTP NON TESTÉ |
| Dépôt parent ou index étranger | Préserver l’état et travailler dans une copie isolée | Motif du changement de copie et étape reprise |
| Changement hors README | Arrêter, examiner la cause puis demander un plan corrigé | Écart, décision et retour contrôlé |

### Extension de 30 minutes
| Minutes | Activité | Résultat |
| --- | --- | --- |
| 90 à 100 | Proposer un AGENTS.md court avec 22-D | Texte proposé sans création dans le projet |
| 100 à 110 | Faire reprendre le README par un autre binôme | Une consigne comprise ou un écart documenté |
| 110 à 120 | Préparer le passage S23 | Questions sur dépôt distant et critères de publication |

Pour l’extension AGENTS.md, expliquer le rôle de [consignes durables pour Codex](https://learn.chatgpt.com/docs/agent-configuration/agents-md). Le texte est conservé dans le journal ou la réponse du prompt. Son installation serait une autre mission. Elle ne fait pas partie de la modification limitée à README.md.

### Retour sur erreur
Privilégier la lecture du diff et une correction ciblée. Une restauration écrase le contenu local du fichier concerné. Ne restaurer le README qu’après conservation de l’essai et confirmation de la référence à récupérer. Aucun nettoyage global n’est nécessaire.

<!-- pagebreak -->
## 7. Clôturer la séance et transmettre

### Livrables du candidat
- `06-workflows/dossier-atelier-vscode-codex.md` : périmètre et définition de fini.
- `06-workflows/prompt-et-reponse-S22.md` : consignes, plan et réponses utiles.
- `06-workflows/journal-decisions.md` : choix et raisons.
- `06-workflows/rapport-apres-action-S22.md` : changements, tests, limites et suite.
- `07-portfolio/preuve-22-atelier-numerique.md` : preuves et contrôle humain.

Ces fichiers sont fournis sous `03-candidat/mon-dossier-challenge-module06/`. Le candidat les complète dans son dossier de suivi séparé du projet. Le README amélioré reste dans sa copie de travail.

### Apprécier la production
| Niveau | Description observable |
| --- | --- |
| À reprendre | Racine incertaine, périmètre non maîtrisé ou faits non vérifiés |
| À améliorer | Action compréhensible, mais test, diff ou trace incomplet |
| Prêt pour contrôle humain | Périmètre respecté, résultats documentés et limites explicites |
| Validé par le pilote | Décision humaine datée après examen des éléments |

La validation n’est jamais cochée à l’avance. Une preuve peut être utile et partielle si Codex ou Git est indisponible. Dans ce cas, préciser la compétence encore à observer.

### Relais du module 06
| Séance | Date | Travail |
| --- | --- | --- |
| S21 | 4 décembre 2026 | Observer, nommer, proposer une organisation |
| S22 | 7 décembre 2026 | Piloter une amélioration jusqu’au commit local contrôlé |
| S23 | 11 décembre 2026 | Approfondir Git et GitHub dans le périmètre autorisé |
| S24 | 14 décembre 2026 | Formaliser le workflow, le README et les preuves |

### Sources de cette adaptation
Le pack documentaire S22 du dépôt Challenge-01-juin-2026 et son rapport de clôture du 15 août 2026 fixent le périmètre et le commit local. Le relais S21 vers S22 fixe les dates de décembre. La durée de 90 minutes avec extension est l’organisation proposée pour cet atelier. Le statut validé du pack historique ne préjuge pas de la validation de cette adaptation.

[Pack S22 et rapport de clôture](https://github.com/elhisse-CLPrepas/Challenge-01-juin-2026/tree/main/05-PROGRAMME-PEDAGOGIQUE/MODULE-06/01-SEANCES/pack-documentaire-seance-22-v1-a-valider)

[Méthodologie éditoriale LN-IA](https://chatgpt.com/space/page_5f843ca94eec8191b32d80c602d33a0c)
