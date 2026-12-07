# Corrigé et repères formateur S22

Version 1.0 du 7 décembre 2026. Repères d’évaluation, sans résultats candidat préremplis.

## Mission attendue
L’amélioration du README doit aider une personne qui ne connaît pas la copie à comprendre le projet, à le lancer avec les prérequis disponibles et à vérifier ce qui est réellement démontré. Les autres fichiers du projet restent inchangés.

## Structure attendue du README
1. Un titre qui correspond au projet observé.
2. Un objectif et un périmètre vérifiables.
3. Une courte liste des fichiers réellement présents.
4. Les prérequis et la commande de lancement réellement disponible.
5. Un scénario de contrôle avec attendu observable.
6. Les limites et les tests non réalisés.

Il n’existe pas une formulation unique. Comparer les propositions aux sources de la copie. Ne pas remplacer le contenu par une description générique.

## Écarts à faire repérer
| Proposition | Décision attendue |
| --- | --- |
| « Améliore tout le projet » | Revenir à un seul objectif et à README.md |
| Mention d’un fichier absent | Corriger le texte à partir de l’arborescence réelle |
| Commande npm sans package.json ni script correspondant | Ne pas l’affirmer, lire la configuration et employer la commande réellement disponible |
| Fonctionnement hors connexion annoncé sans essai | Décrire la limite et le test à réaliser |
| Modification de code pour rendre le README vrai | Refuser l’extension de périmètre, corriger le texte |
| « Test réussi » sans observation | Demander commande, attendu, observé et preuve |
| git diff vide sur README non suivi | Comparer à la référence sauvegardée ou établir le suivi avant l’action |
| Un autre fichier apparaît dans git diff --staged | Préserver l’index et reprendre le commit dans une copie isolée |

## Démonstration avec le secours
Ouvrir `05-demonstration/projet-exercice/README.md`. Comparer ensuite avec `05-demonstration/corrige/README-apres-corrige.md`. Le site fictif présente trois habitudes : nommer, relire, prouver. Son bouton affiche ou masque un conseil. Depuis la racine du projet, lancer `py -m http.server 8000 --bind 127.0.0.1` ou `python -m http.server 8000 --bind 127.0.0.1`, puis ouvrir `http://127.0.0.1:8000`. Lire les fichiers présents et les procédures dans le dossier de démonstration. Le fonctionnement du secours ne certifie pas celui de la PWA personnelle S21. Nommer clairement le support utilisé dans la preuve.

## Questions de contrôle et réponses attendues
- VS Code : éditeur et espace de travail. Il ne valide pas le contenu métier.
- Codex : assistant capable de proposer ou appliquer des changements selon ses permissions. Son message de réussite doit être vérifié.
- Git : versions locales de fichiers suivis. Ce n’est ni une publication ni une sauvegarde automatique de tout le disque.
- Index : ensemble préparé pour le prochain commit. Un commit ordinaire peut inclure des fichiers déjà indexés par un autre travail.
- Diff : comparaison de contenus. `git diff` seul ne révèle pas le contenu des fichiers non suivis.
- Commit : version locale dont le candidat peut expliquer le périmètre. Le push reste pour S23.
- AGENTS.md : consignes durables. Le prompt 22-D propose du texte, sans créer ce fichier durant la mission README seul.

## Ce qui justifie une décision favorable
Le candidat montre sa copie, la mission, un plan, une amélioration fidèle, des observations, un diff explicable et une trace de décision. Le commit local doit être contrôlé et identifiable pour valider cette compétence. Si une étape manque, la preuve peut être partielle, avec reprise précise.

Le formateur ne déduit pas une réussite de la seule présence d’un fichier de preuve. Il fait expliquer un changement et rejouer un contrôle court.
