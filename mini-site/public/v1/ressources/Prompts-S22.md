# Prompts S22

Version 1.0 du 7 décembre 2026. A lecture, B plan, C action, D proposition AGENTS, E rapport, F commit local.

## 22-A - Lire sans modifier

```text
Tu es assistant de production LN-IA.
Lis la copie pédagogique [CHEMIN EXACT] sans modifier aucun fichier.
Lis les consignes applicables, README.md, l’arborescence et les fichiers utiles.
Décris les faits observés : objectif, point d’entrée, fichiers, lancement et tests documentés.
Sépare tes hypothèses et indique la source qui permettrait de les vérifier.
Signale les informations manquantes et l’état Git si tu peux le lire.
Ne reproduis aucun secret ni donnée personnelle. Ne lance aucune action distante.
Termine par cinq questions de cadrage et la liste des fichiers lus.
```

## 22-B - Cadrer et planifier

```text
Prépare un plan sans modifier les fichiers.
OBJECTIF : [AMÉLIORATION PRÉCISE DU README]
CONTEXTE : [COPIE ET SOURCES LUES]
FICHIER DU PROJET AUTORISÉ : README.md uniquement.
FICHIERS PROTÉGÉS : tous les autres fichiers du projet.
CONTRAINTES : conserver les fonctions existantes, ne rien publier ni supprimer.
FINI LORSQUE : [CRITÈRES VÉRIFIABLES]
RÉFÉRENCE AVANT : [COMMIT OU COPIE DU README]
Produis diagnostic, changements prévus, tests existants à exécuter et retour possible.
Si le README est non suivi, explique pourquoi git diff ne suffira pas.
Le journal et la preuve seront remplis séparément dans le kit candidat.
Attends mon accord pour ce plan précis avant de modifier README.md.
```

## 22-C - Appliquer et tester

```text
Le plan ci-dessous a été relu et son application est autorisée :
[COLLER LE PLAN RETENU ET SES LIMITES]
Modifie uniquement README.md dans [CHEMIN EXACT DE LA COPIE].
Appuie chaque description sur un fichier lu ou un résultat observé.
Ne modifie pas le code, les données, les images, la configuration ou les tests.
Exécute seulement les contrôles autorisés et disponibles.
Pour chaque contrôle, indique la commande ou manipulation, l’attendu, l’observé
et le statut RÉUSSI, ÉCHEC ou NON TESTÉ. Donne la cause d’un test non réalisé.
Liste les fichiers changés et résume le diff. Signale les limites.
N’indexe aucun fichier, ne crée pas de commit et ne publie rien à cette étape.
```

## 22-D - Proposer des consignes

```text
Extension de S22 : propose dans ta réponse un AGENTS.md court.
Ne crée et ne modifie aucun fichier. La mission du projet reste limitée à README.md.
Appuie la proposition sur les fichiers lus et les contrôles réels.
Inclure : objectif, fichiers utiles, périmètre protégé, conventions,
commandes vérifiées et critères de fin. Marque À CONFIRMER ce qui manque.
Explique une règle utile et une règle qui serait trop vague.
Le candidat conservera cette proposition dans son dossier de suivi.
Son installation dans le projet ferait l’objet d’une autre mission.
```

## 22-E - Rapporter et prouver

```text
À partir des observations ci-dessous, rédige le rapport après action et la preuve 22.
[COLLER LES OBSERVATIONS RÉELLES ET LES RÉFÉRENCES]
Fournis le texte dans ta réponse pour les modèles du kit candidat.
Ne modifie aucun fichier du projet et ne crée pas de preuve dans sa racine.
Inclure : demande, plan, fichiers lus, changement du README, diff, tests,
attendu, observé, statut, erreurs, corrections, trace Git, limites et prochaine action.
N’invente ni commande exécutée, ni résultat, ni identifiant de commit.
Statut du commit : RÉALISÉ, NON RÉALISÉ ou BLOQUÉ. Conserve le message et la cause.
Si Codex n’a pas servi, indiquer NON EXÉCUTÉ AVEC CODEX.
Laisser la décision humaine, le code du contrôleur et la date à renseigner.
Ne déclarer aucune validation du pilote à sa place.
```

## 22-F - Commit local controle

```text
La modification et ses résultats ont été relus. Prépare un commit local limité.
1. Vérifie la racine et affiche git status --short.
2. Affiche git diff -- README.md et git diff --staged global.
3. Si l’index contient un autre travail, arrête. Préserve son état et propose
   une copie isolée. Ne désindexe et ne restaure aucun changement étranger.
4. Vérifie la référence du README. S’il n’était pas suivi avant l’action,
   ne présente pas le diff comme une comparaison historique avant/après.
5. Indexe seulement README.md avec git add -- README.md.
6. Affiche git status --short puis git diff --staged global.
7. Propose un message décrivant une seule intention. Attends mon accord avant commit.
Après cet accord seulement, crée le commit local et affiche git log -1 --oneline,
git show --stat --oneline HEAD et git status --short.
Ne modifie pas la configuration Git globale. N’ajoute aucun remote. Ne fais aucun push.
Statut du commit : RÉALISÉ quand il existe, NON RÉALISÉ si non tenté,
BLOQUÉ si un empêchement subsiste. Conserve le message et la cause.
```
