# Fiche candidat S22
## Réaliser et expliquer une amélioration limitée

Module 06, semaine 11, séance 22
Lundi 7 décembre 2026, horaire à préciser
Abderrahman EL HISSE, LAB-NUMÉRIQUE-IA
Adaptation Automne 2026, version 1.0, à relire

Votre mission : améliorer uniquement le README d’une copie de travail. Vous gardez la demande, le plan, les différences, les tests et la décision. Le socle dure 90 minutes.

### 1. Situez votre travail
| Champ | À renseigner |
| --- | --- |
| Code du binôme | ........................................ |
| Copie utilisée | Copie S21 ou projet de secours |
| Racine ouverte | ........................................ |
| Pièces S21 retrouvées | ........................................ |
| Codex | Disponible / indisponible / non vérifié |
| Git | Disponible / indisponible / non vérifié |

Le projet de secours « Mon atelier numérique » se trouve dans `05-demonstration/projet-exercice/`. Les documents à compléter sont dans votre kit `mon-dossier-challenge-module06/`, séparé du projet.

### 2. Repérez votre environnement
- [ ] Je montre l’explorateur et la racine de ma copie.
- [ ] Je retrouve le README, la recherche et l’aperçu Markdown.
- [ ] Je sais où les commandes du terminal sont exécutées.
- [ ] Je distingue le projet source, ma copie et mes preuves.
- [ ] Je connais les consignes AGENTS.md si ce fichier existe.

### 3. Vérifiez la référence avant modification
Avec Git, affichez la racine, `git status --short`, `git diff --staged` et le suivi du README. Ne touchez pas à l’index d’un autre travail. Si README.md n’est pas suivi, `git diff` ne montrera pas sa modification. Établissez une référence dans une copie isolée avec le formateur ou conservez une copie avant/après pour la comparaison VS Code.

<!-- pagebreak -->
## 4. Cadrez la demande

| Rubrique | Votre réponse |
| --- | --- |
| Objectif | À quoi doit servir le README amélioré ? |
| Contexte | Quels fichiers apportent les faits utiles ? |
| Fichier autorisé | README.md de la copie uniquement |
| Fichiers protégés | Tous les autres fichiers du projet |
| Fini lorsque | Quels éléments pourra vérifier un autre candidat ? |
| Retour possible | Où se trouve la référence avant modification ? |

Complétez `dossier-atelier-vscode-codex.md`. Utilisez 22-A pour lire sans modifier puis 22-B pour obtenir le diagnostic et le plan. Le plan doit nommer le fichier, les changements et les contrôles prévus.

### 5. Relisez le plan
- [ ] Le plan correspond à mon objectif.
- [ ] Il distingue les faits observés des hypothèses.
- [ ] Il respecte README.md comme seul fichier du projet modifiable.
- [ ] Il prévoit un contrôle des liens et du lancement réellement disponible.
- [ ] J’ai donné mon accord pour ce plan précis.

### 6. Appliquez une petite modification
Utilisez 22-C après l’accord. Faites corriger la structure ou une consigne du README. Si l’assistant veut modifier du code, arrêtez cette action et faites réviser le plan.

Consignez les prompts, la réponse et les passages retenus dans `prompt-et-reponse-S22.md`. Ne recopiez pas de secrets ni de données personnelles dans la preuve.

### Si Codex est indisponible
Réalisez la lecture et l’amélioration manuellement dans VS Code. Inscrivez « NON EXÉCUTÉ AVEC CODEX ». Vous pouvez continuer les contrôles et Git. Vous ne présenterez pas cette étape comme une exécution de l’assistant.

<!-- pagebreak -->
## 7. Testez puis relisez les différences

| Test | Attendu | Observé et statut |
| --- | --- | --- |
| Exactitude du texte | Fichiers et fonctions réellement présents | À compléter |
| Liens du README | Bonne destination | À compléter |
| Lancement local | Bonne copie ouverte | À compléter |
| Geste témoin avant/après | Résultat maintenu | À compléter |
| Périmètre du diff | README.md seul modifié | À compléter |

Pour chaque contrôle, choisissez RÉUSSI, ÉCHEC ou NON TESTÉ. Ajoutez la manipulation ou la commande et une observation. Si le test manque, indiquez la cause et la reprise prévue.

### 8. Préparez le commit local
```bash
git status --short
git diff -- README.md
git diff --staged
```
Si l’index contient un autre travail, conservez son état et demandez au formateur une copie isolée. Ne désindexez pas les fichiers d’un autre travail.

```bash
git add -- README.md
git status --short
git diff --staged
```
Relisez ce diff global. Il doit porter uniquement sur le README attendu. Proposez un message puis attendez l’accord du formateur avant le commit.

```bash
git commit -m "docs: clarifier le README de l'atelier"
git log -1 --oneline
git show --stat --oneline HEAD
git status --short
```

Statut du commit : RÉALISÉ quand il existe, NON RÉALISÉ s’il n’a pas été tenté, BLOQUÉ si un empêchement subsiste. Si Git est absent, gardez la comparaison avant/après, indiquez BLOQUÉ, la cause et la reprise. Aucun push n’est demandé pour S22.

<!-- pagebreak -->
## 9. Documentez votre action

### Livrables à compléter
| Fichier | Ce qu’il doit montrer |
| --- | --- |
| dossier-atelier-vscode-codex.md | Objectif, périmètre et résultat attendu |
| prompt-et-reponse-S22.md | Demande, plan et réponses conservées |
| journal-decisions.md | Décision, raison et conséquence |
| rapport-apres-action-S22.md | Changement réel, tests, Git et limites |
| preuve-22-atelier-numerique.md | Éléments vérifiables pour le contrôle humain |

Le prompt 22-E aide à rédiger à partir de vos observations. Il ne peut pas inventer un test ou donner le visa du formateur.

### 10. Expliquez votre production sans l’IA
1. Quelle différence avez-vous conservée et pourquoi ?
2. Quel contrôle a réellement été effectué ?
3. Que contient votre commit local ?
4. Quel élément reste à reprendre ou à vérifier ?

### Décision de contrôle humain
Code du contrôleur : ........................................

Date : ........................................

Statut retenu : ........................................

Raison et prochaine action :

................................................................................

................................................................................

La grille fournit quatre niveaux : À reprendre, À améliorer, Prêt pour contrôle humain, Validé par le pilote. Aucun niveau n’est préattribué.

### Préparer S23
Conservez votre copie, les références avant/après et votre preuve. La séance du vendredi 11 décembre poursuit le travail sur Git et GitHub. L’horaire reste à préciser.

Source : pack S22, clôture du 15 août 2026, adapté au relais S21 du Challenge Automne 2026. Les résultats présents dans votre fiche restent à renseigner.
