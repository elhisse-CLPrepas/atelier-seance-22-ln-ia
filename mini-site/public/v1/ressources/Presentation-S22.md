# Atelier S22 — Manipuler dans l’atelier VS Code et Codex

LN-IA · Challenge 100 Jours · Module 06 · Semaine 11

Lundi 7 décembre 2026. Socle de 90 minutes et prolongement facultatif de 30 minutes. Horaire non fixé dans le relais source.

Prof. Abderrahman EL HISSE

Version 1.0 à relire. La décision pédagogique appartient au formateur.

Ce document accompagne les 24 diapositives éditables et leur version PDF. Il rassemble les textes, les commandes et les repères d’animation. Les résultats des candidats et leur validation restent à renseigner pendant l’atelier.

## Mode d’emploi

Projetez le PowerPoint ou le PDF. Utilisez les notes ci-dessous pour la démonstration et les contrôles. Le travail porte sur le README de la copie pédagogique issue de S21. Le cas fictif « Mon atelier numérique » permet une reprise si cette copie manque.

Le socle se termine par un commit local contrôlé. La preuve 22 et le rapport sont conservés hors de ce commit limité au README.

## Diapositive 01 — Manipuler dans l’atelier — VS Code et Codex

CHALLENGE 100 JOURS

Une amélioration limitée jusqu’au commit local contrôlé

### Texte présenté

- Module 06, semaine 11, séance 22
- Lundi 7 décembre 2026
- Prof. Abderrahman EL HISSE
- V1.0 à relire

### Repères pour le formateur

- Ouvrir en rappelant le projet du Module 05 et les pièces produites en S21.
- Annonce : chacun clarifiera le README de sa copie puis montrera les contrôles réellement réalisés.
- 90 minutes pour le socle. Prévoir jusqu’à 30 minutes supplémentaires pour la reprise et la relecture. Aucun horaire n’est fixé dans la source automne.

Sources : 1.

## Diapositive 02 — Votre livrable à la fin de S22

RÉSULTAT ATTENDU

Un tiers peut comprendre le changement et vérifier sa trace

### Texte présenté

- Un README fidèle au projet et plus facile à utiliser.
- Un changement relu et des tests renseignés.
- Un commit local limité ou un blocage expliqué.
- Une preuve 22 et une décision humaine.

### Repères pour le formateur

- Question de départ : si un collègue ouvre votre dossier demain, saura-t-il lancer et contrôler le projet ?
- Faire distinguer un fichier visible, un test exécuté et un résultat interprété.
- Un candidat sans Git peut produire les autres pièces. Son commit reste NON RÉALISÉ avec la cause.

Sources : 1.

## Diapositive 03 — La place de S22 dans le module

CONTINUITÉ

La copie et les pièces de S21 deviennent notre point de départ

### Texte présenté

- S21, 4 décembre : observer et organiser.
- S22, 7 décembre : piloter une amélioration limitée.
- S23, 11 décembre : approfondir Git et GitHub.
- S24, 14 décembre : formaliser et présenter les preuves.

### Repères pour le formateur

- Source calendrier : S21-Relais-S22.md, pack automne.
- La source du dépôt est antérieure. On reprend sa progression sans reprendre ses dates d’août.
- Le socle S22 se termine en local. Les actions distantes appartiennent à un périmètre pédagogique séparé.

Sources : 1, 2.

## Diapositive 04 — Un parcours de 90 minutes

DÉROULÉ

30 minutes supplémentaires pour reprendre un blocage ou relire en binôme

### Texte présenté

- 0–10 min : reprise S21, racine et référence.
- 10–25 min : démonstration guidée.
- 25–40 min : mission, prompt et plan.
- 40–60 min : modification et tests.
- 60–75 min : diff, index et commit local.
- 75–90 min : preuve, relecture et relais.

### Repères pour le formateur

- Socle de 90 minutes, avec 30 minutes facultatives de 90 à 120 minutes pour reprendre un blocage ou approfondir la relecture.
- La démonstration précède le cadrage individuel. Le candidat travaille ensuite dans sa copie.
- Cette répartition adapte la durée source de 90 à 120 minutes au pack automne.
- Préparer les outils et la version de départ Git avant la séance. Le parcours de secours permet de conserver la trace du travail lorsqu’un outil manque.

Sources : 1.

## Diapositive 05 — Vous gardez la décision

RÔLES

Chaque outil a une fonction dans l’atelier

### Texte présenté

- Vous : objectif, périmètre et décision.
- VS Code : fichiers, recherche et aperçu.
- Codex : lecture, proposition et modifications autorisées.
- Git : différences et historique local.

### Repères pour le formateur

- Demander au groupe : qui peut dire qu’un contenu est correct pour son public ?
- Codex peut exécuter des commandes selon ses permissions. Le candidat doit lire les résultats et vérifier les fichiers.
- Git mémorise des versions suivies. Cela ne remplace pas la sauvegarde complète du dossier.

Sources : 1.

## Diapositive 06 — Ouvrez la bonne copie

PRÉPARER

Reprenez le dossier de travail issu de S21

### Texte présenté

- Vérifiez le chemin de la racine dans VS Code.
- Retrouvez README.md, 06-workflows et 07-portfolio.
- Notez les changements déjà présents.
- Ouvrez le projet local avant de le modifier.

### Commandes

```bash
git rev-parse --show-toplevel
git status --short
```

### Repères pour le formateur

- Conserver la source d’origine. Utiliser une copie dédiée au travail S22. Pour le cas de remplacement, les preuves et workflows se trouvent hors de projet-exercice.
- Exécuter git rev-parse --show-toplevel et git status si un dépôt existe. Comparer le chemin affiché à la racine attendue.
- Si un dépôt parent existe ou si l’index contient d’autres changements, demander au formateur comment préserver cet état. Ne pas le vider.

Sources : 1.

## Diapositive 07 — Repérez quatre zones de VS Code

PRENDRE EN MAIN

Un geste concret dans chaque zone

### Texte présenté

- Explorateur : retrouvez README.md.
- Recherche : trouvez le nom du projet.
- Aperçu Markdown : lisez le README comme un visiteur.
- Terminal : vérifiez le dossier avant une commande.

### Repères pour le formateur

- Montrer la racine dans l’explorateur. Faire ouvrir le README puis son aperçu Markdown.
- Demander une recherche dans le dossier, pas sur toute la machine.
- Séparer clairement la conversation Codex du terminal. Un prompt n’est pas une commande shell.

Sources : 1.

## Diapositive 08 — La mission porte sur README.md

CADRER

Expliquez ce qui existe dans votre copie

### Texte présenté

- Objectif du projet et public concerné.
- Structure utile du dossier.
- Lancement local réellement disponible.
- Tests disponibles et limites connues.

### Repères pour le formateur

- Périmètre : seul README.md change dans le projet support.
- Préserver le code, les données, les images, le manifeste et le service worker. Les preuves de l’atelier restent séparées du commit README.
- Si une commande ou une fonction manque dans le projet, le README doit le dire. Ne pas lui attribuer une fonction inventée.

Sources : 1.

## Diapositive 09 — Écrivez une demande vérifiable

PROMPT

Quatre rubriques pour guider l’assistant

### Texte présenté

- Objectif : clarifier le README.
- Contexte : copie S21 et fichiers pertinents.
- Contraintes : modifier uniquement README.md.
- Fini lorsque : un tiers peut lancer et contrôler le projet.

### Repères pour le formateur

- Faire reformuler le résultat attendu par un candidat.
- La précision du critère de fin permet de relire le résultat. Éviter « améliore tout ».
- Demander un diagnostic et un plan avant la modification. La décision humaine intervient sur le plan concret.

Sources : 1.

## Diapositive 10 — Commencez par une lecture seule

DIAGNOSTIQUER

L’assistant décrit les faits avant de proposer une action

### Texte présenté

- Identifier les fichiers effectivement présents.
- Lire le README et le mode de lancement.
- Repérer les tests et les limites.
- Séparer un fait observé d’une information manquante.

### Repères pour le formateur

- Prompt : Lis cette copie sans la modifier. Résume son objectif, son lancement, ses tests et les informations à confirmer.
- Contrôler le résumé avec l’explorateur et le contenu réel.
- Le diagnostic ne doit ni installer des outils ni réorganiser les dossiers.

Sources : 1.

## Diapositive 11 — Approuvez un plan limité

DÉCIDER

La proposition doit annoncer son seul fichier cible

### Texte présenté

- Le plan nomme README.md.
- Chaque ajout correspond à un élément vérifiable.
- Le plan précise les contrôles à effectuer.
- L’accord du formateur autorise la modification.

### Repères pour le formateur

- Demander : que va changer l’assistant et comment le vérifierons-nous ?
- Si le plan touche un autre fichier, demander un plan corrigé avant exécution.
- Le formateur approuve le plan avant la modification. Il relit ensuite le diff avant l’indexation, puis autorise le commit après les contrôles.

Sources : 1.

## Diapositive 12 — Un README plus facile à reprendre

COMPARER

Exemple pédagogique à adapter aux fichiers réellement présents

### Texte présenté

- Avant : le lancement et les contrôles sont imprécis.
- Après : le dossier, l’action et le résultat attendu sont nommés.
- Chaque commande doit correspondre à ce projet.

### Exemple avant

```text
Mon atelier numérique

Mini-site de démonstration LN-IA.

Trois habitudes de travail.
Un conseil à la demande.
```

### Exemple après

```text
Mon atelier numérique

Ouvrir la racine projet-exercice.
py -m http.server 8000 --bind 127.0.0.1

Ouvrir http://127.0.0.1:8000/
Tester « Afficher un conseil ».
Renseigner le résultat observé.
```

### Repères pour le formateur

- Extraits du cas fictif de remplacement « Mon atelier numérique ». Le corrigé complet accompagne le pack.
- Le cas propose trois habitudes : nommer, relire et prouver. Le bouton affiche ou masque un conseil.
- Ce cas est distinct de la PWA Module 05. Le candidat disposant de sa copie S21 travaille dans celle-ci.
- La commande py suppose le lanceur Python Windows. La variante python figure dans le corrigé.
- Les résultats indiqués dans le corrigé sont attendus. Les observations réelles restent à renseigner.

Sources : 1.

## Diapositive 13 — Lisez ce qui a changé

CONTRÔLER

Le diff permet de relier votre intention à chaque ligne

### Texte présenté

- Repérez les lignes supprimées et ajoutées.
- Reliez chaque ajout au plan approuvé.
- Vérifiez que README.md est le seul fichier ciblé.
- Un fichier non suivi peut manquer dans le diff.

### Commandes

```bash
git status --short
git diff -- README.md
```

### Repères pour le formateur

- Git diff montre les différences non indexées de fichiers suivis. Un README nouveau et non suivi n’y apparaît pas comme une modification habituelle.
- Toujours compléter le diff par git status. Pour l’exercice sur copie neuve, une version de départ du README doit exister dans Git.
- Ne pas conclure « aucun changement » seulement parce que git diff est vide. Le formateur valide le diff avant la préparation du commit.

Sources : 1.

## Diapositive 14 — Testez avant puis après

VÉRIFIER

Renseignez ce que vous observez réellement

### Texte présenté

- La page locale s’ouvre depuis le chemin annoncé.
- Les liens du README mènent aux bonnes cibles.
- Les commandes correspondent aux outils disponibles.
- Chaque contrôle reçoit un résultat et une observation.

### Repères pour le formateur

- Trois résultats possibles : RÉUSSI, ÉCHEC, NON TESTÉ.
- Le test avant établit l’état de départ. Le test après vérifie que la documentation décrit encore le projet et que la PWA fonctionne.
- Écrire une observation précise : adresse ouverte, lien testé, message affiché. Ne pas déclarer une installation ou un mode hors ligne testé si cela n’a pas été fait.

Sources : 1.

## Diapositive 15 — Git distingue trois états

GIT LOCAL

Enregistrer le fichier et créer un commit sont deux actions différentes

### Texte présenté

- Dossier de travail : la version que vous éditez.
- Index : la version sélectionnée pour le commit.
- Commit : une version conservée dans l’historique local.

### Schéma éditable

| État | Contenu | Passage vers l’état suivant |
| --- | --- | --- |
| Dossier de travail | Version que vous éditez | `git add -- README.md` |
| Index | Version sélectionnée | `git commit` |
| Historique local | Version conservée | — |

Vous pouvez modifier un fichier après l’avoir indexé. Relisez alors les deux états.

### Repères pour le formateur

- Montrer le passage dossier de travail vers index par git add -- README.md.
- Montrer le passage index vers historique par git commit.
- Si le README est modifié après git add, il existe une différence entre le dossier de travail et l’index. Relire puis sélectionner à nouveau la version voulue.

Sources : 1.

## Diapositive 16 — Préparez une version de départ

GIT LOCAL

Ce contrôle précède la modification du README sur une copie neuve

### Texte présenté

- Dépôt existant : préserver son historique et son index.
- Copie sans dépôt : vérifier la racine et le dépôt parent.
- Créer une base locale limitée avec le formateur.
- Puis seulement réaliser la modification S22.

### Repères pour le formateur

- Le formateur prépare le point de départ avant la démonstration afin que git diff montre l’avant/après du README.
- Dans une copie neuve sans dépôt parent : contrôler les fichiers et .gitignore, puis git init, git add -- README.md, git diff --staged et un commit initial limité au README.
- Ce premier commit est la base pédagogique. Le commit S22 suivant conserve l’amélioration. Si la base manque après modification, ne pas inventer un historique. Signaler la limite.
- Lire git status --short et git diff --staged avant toute nouvelle indexation. Si d’autres fichiers sont déjà indexés, conserver cet état et solliciter le formateur.

Sources : 1.

## Diapositive 17 — Sélectionnez puis relisez l’index

GIT LOCAL

Le prochain commit porte sur tout le contenu indexé

### Texte présenté

- Sélectionnez explicitement README.md.
- Relisez la liste complète des fichiers indexés.
- Relisez toutes les différences indexées.
- Si un autre fichier apparaît, arrêtez le commit.

### Commandes

```bash
git add -- README.md
git status --short
git diff --staged --name-only
git diff --staged
```

### Repères pour le formateur

- Un git add -- README.md ne retire pas les fichiers précédemment indexés.
- Git diff --staged doit être global afin de voir tout ce que contiendrait le commit.
- Faire expliquer le choix des lignes. Ne pas utiliser git add . pour cette mission.
- Si l’index contient des travaux antérieurs, le formateur choisit comment les préserver. Le candidat ne les désindexe pas mécaniquement.

Sources : 1.

## Diapositive 18 — Créez un commit que vous pouvez expliquer

GIT LOCAL

Après les tests, la relecture et l’accord du formateur

### Texte présenté

- Donnez un message qui décrit le changement.
- Contrôlez le commit réellement créé.
- Notez son identifiant dans la preuve.
- Vérifiez l’état final du dossier.

### Commandes

```bash
git commit -m "docs: clarifier le README"
git log -1 --oneline
git show --stat HEAD
git status --short
```

### Repères pour le formateur

- La commande peut échouer si l’identité Git n’est pas configurée. Faire compléter la configuration locale par le candidat sans utiliser une identité fictive à sa place.
- Git show --stat HEAD permet d’examiner les fichiers du dernier commit. Git show HEAD -- README.md permet une lecture plus détaillée si nécessaire.
- Le commit reste local. Aucun dépôt distant n’est nécessaire au socle de S22.

Sources : 1.

## Diapositive 19 — À vous : clarifiez votre README

ATELIER

20 minutes de production puis contrôles guidés

### Texte présenté

- Reprenez la copie et la version de départ.
- Faites lire le projet puis approuvez un plan.
- Modifiez uniquement README.md.
- Comparez, testez puis préparez la trace.

### Repères pour le formateur

- Livrables : README modifié, prompt utilisé, plan approuvé, observations de tests et diff lisible.
- Laisser 12 minutes pour produire puis 8 minutes pour une première relecture. La phase Git suit avec le groupe.
- Critère : un autre candidat comprend le lancement et les contrôles sans explication orale supplémentaire.
- Le modèle de README fourni est une aide. Le candidat conserve les informations vraies de son propre projet.

Sources : 1.

## Diapositive 20 — Conservez une preuve 22 lisible

DOCUMENTER

Le lecteur doit pouvoir distinguer action, résultat et décision

### Texte présenté

- Copie utilisée, objectif et fichier autorisé.
- Prompt, plan et accord reçu.
- Avant/après, diff et résultats des tests.
- Commit réel ou cause de non-réalisation.
- Rapport après action et décision du formateur.

### Repères pour le formateur

- Classer la preuve dans 07-portfolio et les documents de workflow dans 06-workflows selon la convention du module.
- Écrire le SHA réel, pas une valeur d’exemple. Une capture complète le texte sans le remplacer.
- Les documents de preuve ne font pas partie du commit limité au README. Leur suivi éventuel constitue une action séparée.
- Conserver les statuts RÉUSSI, ÉCHEC, NON TESTÉ et À RELIRE selon les observations.

Sources : 1.

## Diapositive 21 — Relisez en binôme

RELIRE

Une autre personne vérifie que votre trace suffit

### Texte présenté

- Peut-elle lancer le projet avec votre README ?
- Retrouve-t-elle le changement annoncé dans le diff ?
- Comprend-elle les résultats des tests ?
- Retrouve-t-elle le commit ou le blocage ?

### Repères pour le formateur

- Chaque binôme échange les rôles auteur et relecteur.
- Retour attendu : un point vérifié, une information manquante et une correction proposée si nécessaire.
- Le formateur décide : validé, à compléter ou à revoir. La grille est qualitative, sans note sur 100.
- Un brouillon prêt pour relecture n’est pas automatiquement validé.

Sources : 1.

## Diapositive 22 — Poursuivez avec un parcours de secours

DÉBLOQUER

Le contrôle reste possible quand un outil manque

### Texte présenté

- Codex indisponible : lisez et modifiez manuellement.
- Git indisponible : conservez les versions avant/après.
- Test impossible : indiquez NON TESTÉ et sa cause.
- Index inattendu : préservez-le et appelez le formateur.

### Repères pour le formateur

- Noter NON EXÉCUTÉ AVEC CODEX si l’assistant n’a pas fonctionné.
- Sans Git, aucun commit n’est revendiqué. Comparer les deux fichiers et prévoir la reprise.
- Aucune réinstallation précipitée ni commande destructive pendant la démonstration.
- La reprise doit porter sur le blocage réel. Les 30 minutes supplémentaires peuvent être utilisées ici.

Sources : 1.

## Diapositive 23 — Préparez la suite vers S23

TRANSMETTRE

À partir du dépôt local contrôlé

### Texte présenté

- Rassemblez README, preuve 22 et rapport.
- Contrôlez les données qui pourraient être partagées.
- Notez le besoin éventuel de dépôt distant.
- S23 approfondira Git et GitHub dans le périmètre autorisé.

### Repères pour le formateur

- Date source automne : vendredi 11 décembre 2026. Horaire à préciser.
- La source du 17 août autorisait une extension distante. Cette séance conserve le socle local confirmé par le relais S21 de décembre.
- Un push et une publication GitHub Pages correspondent à des actions différentes. Elles nécessitent un périmètre de partage défini.

Sources : 1, 2.

## Diapositive 24 — Expliquez votre production en une minute

SYNTHÈSE

Le formateur juge le résultat à partir des pièces présentées

### Texte présenté

- Quel besoin avez-vous traité ?
- Quel fichier avez-vous modifié ?
- Quel contrôle avez-vous réellement exécuté ?
- Quelle trace permet de retrouver le changement ?

L’IA propose. L’humain contrôle. LN-IA valide.

### Repères pour le formateur

- Faire répondre chaque candidat avec son dossier ouvert.
- Question de contrôle : git diff vide signifie-t-il toujours aucun changement ? Réponse : non, examiner le statut, les fichiers non suivis et l’index.
- Question de contrôle : git add -- README.md garantit-il un commit contenant seulement README.md ? Réponse : non, l’index peut déjà contenir d’autres fichiers.
- Principe LN-IA : L’IA propose. L’humain contrôle. LN-IA valide.

Sources : 1.

## Sources de la présentation

1. https://github.com/elhisse-CLPrepas/challenge-01-juin-2026/blob/main/05-PROGRAMME-PEDAGOGIQUE/MODULE-06/01-SEANCES/pack-documentaire-seance-22-v1-a-valider/01-support-formateur-seance-22-v1-a-valider.md

2. Pack Atelier S21 LN-IA, 2 décembre 2026, ressources/S21-Relais-S22.md

## Décisions d’adaptation

- Le calendrier du relais S21 de décembre fixe la séance S22 au lundi 7 décembre 2026. Le support GitHub antérieur fournit la progression pédagogique.
- Les étapes Git restent locales dans le socle. L’extension distante citée dans les décisions du 17 août fait l’objet d’un périmètre séparé.
- Le cas « Mon atelier numérique » est un exemple fictif de remplacement. Son corrigé ne constitue pas une preuve de résultat du candidat.
- Le README doit être suivi dans une version de départ avant sa modification. Un fichier non suivi ne produit pas un diff ordinaire.
- Le commit contient tout l’index. Le contrôle de git diff --staged est global. Les travaux antérieurs sont préservés.
- La validation reste qualitative : validé, à compléter ou à revoir. Aucun score sur 100 n’est introduit.
