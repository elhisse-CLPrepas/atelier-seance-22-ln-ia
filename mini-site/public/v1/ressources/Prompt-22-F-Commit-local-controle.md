# Prompt 22-F - Commit local controle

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
