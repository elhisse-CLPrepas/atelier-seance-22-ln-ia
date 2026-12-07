# Démonstration S22 — Une amélioration du README

Version 1.0.0 · Préparation du 7 décembre 2026

## Rôle du cas

Ce mini-site fictif remplace le projet personnel du candidat lorsqu'il n'est pas disponible. Il ne reproduit pas la PWA originale du Module 05.

Le candidat améliore `README.md`. Les autres fichiers du projet restent protégés. Les documents de preuve se remplissent hors de ce projet, dans le dossier candidat.

Le corrigé constitue un exemple. Plusieurs formulations peuvent répondre aux critères.

## 1. Préparer une copie d'exercice

Extraire tout le ZIP. Copier le dossier `05-demonstration` dans un dossier d'exercice distinct. Conserver le dossier original pour retrouver l'état initial.

Dans VS Code, ouvrir le sous-dossier `projet-exercice` de cette copie. Vérifier la présence de `index.html`, `README.md`, `AGENTS.md`, `css`, `js` et `docs`.

Le pack livré ne contient aucun dossier `.git`.

## 2. Observer la page avant le changement

Ouvrir le terminal de VS Code. Le terminal doit pointer sur `projet-exercice`.

Sous Windows, avec le lanceur Python :

```powershell
py --version
py -m http.server 8000 --bind 127.0.0.1
```

Si `py` n'est pas disponible et que `python` est installé :

```powershell
python --version
python -m http.server 8000 --bind 127.0.0.1
```

Ouvrir `http://127.0.0.1:8000/`. Garder ce terminal ouvert. Pour les commandes Git, ouvrir un second terminal à la même racine.

Vérifier le titre, les trois cartes et le bouton. Afficher puis masquer le conseil. Atteindre le bouton avec Tab et l'activer avec Entrée. Noter le résultat observé.

Si le port 8000 est occupé, choisir le port 8001 et ouvrir `http://127.0.0.1:8001/`. Cette adaptation doit apparaître dans la preuve.

## 3. Confirmer la racine Git

Dans le second terminal PowerShell :

```powershell
Get-Location
git --version
git rev-parse --show-toplevel
```

Interpréter le résultat avant d'agir :

| Résultat | Suite |
|---|---|
| Git indique que le dossier n'appartient à aucun dépôt | Une initialisation locale peut être faite après confirmation de cette copie |
| La racine affichée correspond exactement à `projet-exercice` | Conserver ce dépôt et examiner son état |
| La racine affichée est un dossier parent | Faire vérifier la copie par le formateur avant toute initialisation ou indexation |
| Git n'est pas disponible | Suivre la variante sans Git décrite en fin de guide |

Ne pas initialiser un dépôt imbriqué pour contourner une racine parent détectée. Le formateur choisit un emplacement d'exercice distinct.

## 4. Préparer un état initial suivi

Cette étape précède la modification du README. Elle permet d'observer ensuite un vrai diff.

Uniquement si aucun dépôt n'existe à cette racine et après confirmation du formateur :

```powershell
git init
```

Examiner ensuite le dépôt :

```powershell
git status --short
git diff --staged
git ls-files -- README.md
```

Si l'index contient déjà des changements, ne pas les effacer et ne pas les remplacer. Le formateur examine cet état avant la suite.

Si `README.md` est déjà suivi avec un état initial enregistré, cette préparation peut être inutile. Le vérifier avec le formateur.

Dans le nouveau dépôt de la copie, sélectionner seulement le README initial :

```powershell
git add -- README.md
git diff --staged
```

Le diff indexé doit montrer uniquement le README initial. Lire le contenu complet.

Après cette relecture :

```powershell
git commit -m "docs: enregistrer le README initial"
git log --oneline -n 1
git status --short
```

Si Git demande une identité, configurer uniquement une identité approuvée avec le formateur. Ne pas copier une adresse fictive du support dans votre configuration personnelle.

Les autres fichiers apparaissent comme non suivis dans ce dépôt pédagogique minimal. C'est attendu : cette démonstration suit uniquement les deux états du README. Un projet réel versionnera ses fichiers autorisés selon son propre plan.

## 5. Cadrer la demande à l'assistant

```text
Lis AGENTS.md et les fichiers de ce projet.

Objectif : rendre README.md utile à une personne qui découvre le mini-site.
Contexte : cas fictif S22 « Mon atelier numérique ».
Fichier autorisé : README.md uniquement.
Fichiers protégés : tous les autres fichiers.
Fini lorsque : le README explique l'objectif, le public, les fichiers,
le lancement HTTP local, les contrôles attendus et les limites.

Commence par un diagnostic et un plan. Ne modifie rien à cette étape.
N'invente aucune commande ni aucun résultat de test.
```

Relire le plan. Après accord, demander l'application du seul changement autorisé.

Le fichier `corrige/README-apres-corrige.md` donne un résultat possible. Il se lit en dehors du projet. Ne pas le présenter comme un résultat produit par le candidat.

## 6. Contrôler la modification

Dans le terminal à la racine du projet :

```powershell
git status --short
git diff -- README.md
```

Un fichier non suivi n'apparaît pas dans un diff classique. Si le README ne donne aucun diff, examiner `git status` et `git ls-files -- README.md`. Ne pas conclure automatiquement qu'il n'y a eu aucun changement.

Recharger la page. Refaire les contrôles du bouton et du clavier. Vérifier les chemins du nouveau README. Les résultats observés doivent être inscrits par le candidat.

Le contrôleur local se lance depuis `projet-exercice` :

```powershell
py ..\controle\verifier_demo.py --projet . --phase apres
```

Remplacer `py` par `python` si nécessaire. Le script exige Python 3.9 ou version ultérieure. Il lit les fichiers et n'écrit rien. Il vérifie les empreintes, les liens locaux et la présence d'un changement du README. Si Node est disponible, il vérifie aussi la syntaxe JavaScript sans exécuter le script.

Avant le changement, utiliser `--phase avant`.

Ce contrôle technique ne remplace pas la lecture du README ni l'observation dans le navigateur.

## 7. Enregistrer le changement local

Le formateur confirme le périmètre après les contrôles.

```powershell
git add -- README.md
git status --short
git diff --staged
```

Relire le diff indexé global, sans filtre de fichier. Un commit enregistre tout ce qui est présent dans l'index. Si un autre fichier y apparaît, arrêter cette étape et faire examiner l'état sans effacer l'index existant.

Lorsque seul le changement prévu est sélectionné et relu :

```powershell
git commit -m "docs: expliquer le lancement et les controles du mini-site"
git log --oneline -n 2
git status --short
```

Noter les identifiants réels des commits. Un commit local ne réalise ni push ni publication web.

## 8. Conserver la preuve

Dans le dossier candidat, compléter la preuve 22 avec :

- la racine de la copie
- le prompt et le plan
- les changements du README
- les contrôles attendus et observés
- la lecture du diff indexé
- l'identifiant réel du commit ou la cause du statut NON TESTÉ
- la décision humaine et la prochaine action

Pour arrêter le serveur HTTP, revenir dans son terminal et utiliser Ctrl+C.

## Variante sans Git ou sans assistant

Sans Git, comparer le README avec `corrige/README-avant.md` dans VS Code et renseigner la partie Git comme NON TESTÉ. Ne pas inventer de commit.

Sans assistant disponible, utiliser le prompt comme grille de rédaction manuelle. Renseigner « Rédaction manuelle, assistant non utilisé ».

Les fichiers `corrige` et `controle` restent hors du projet pour préserver la règle « README uniquement ».
