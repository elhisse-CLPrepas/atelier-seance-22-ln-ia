export const flashcards = [
 ['Quel fichier le participant peut-il améliorer en S22 ?', 'README.md de sa copie pédagogique.', 'La production de ce support V2 relève d’une autre mission. Les autres fichiers du projet candidat restent protégés.'],
 ['Que conserver avant de modifier un README ?', 'Une référence initiale vérifiable.', 'Un fichier non suivi n’apparaît pas dans git diff ordinaire. Vérifiez son suivi et préparez la comparaison avec le formateur.'],
 ['Quand appliquer le plan proposé par l’assistant ?', 'Après la relecture et la décision humaines.', 'Le diagnostic 22-A précède le plan 22-B ; la proposition de l’assistant ne vaut pas autorisation.'],
 ['Pourquoi conserver la réponse initiale après une correction ?', 'Pour expliquer le chemin entre la demande et le résultat.', 'Le carnet conserve séparément demande, réponse initiale, correction et réponse finale.'],
 ['Que montre git diff --staged sans chemin ?', 'Tout le contenu préparé pour le prochain commit normal.', 'Un autre travail peut déjà être indexé. Préservez son état et faites clarifier le périmètre avant le commit.'],
 ['Quel statut donner à un contrôle non exécuté ?', 'NON TESTÉ.', 'Sans observation réelle, on ne peut conclure ni à une réussite ni à un échec.'],
 ['Git est indisponible : le socle est-il terminé ?', 'La partie Git du socle reste à compléter.', 'Conservez l’avant et l’après, renseignez NON RÉALISÉ ou BLOQUÉ pour le commit et décrivez la reprise nécessaire.'],
 ['Le ZIP du carnet contient-il le projet et les captures ?', 'Non : cinq pièces Markdown, un JSON et un guide.', 'Les chemins 06-workflows et 07-portfolio sont conservés. Joignez vos traces réelles séparément.'],
 ['Le quiz ou un export valide-t-il le travail ?', 'La décision appartient au relecteur humain.', 'Les repères du quiz et les déclarations du carnet facilitent la relecture ; ils ne certifient pas la compétence.'],
 ['Le prompt 22-D autorise-t-il à créer AGENTS.md ?', 'Il propose des règles dans la conversation.', 'Cet approfondissement facultatif ne change pas le périmètre README seul. L’écriture demande une tâche distincte.'],
];
export const piecesPortfolio = [
 ['06-workflows/dossier-atelier-vscode-codex.md','Mission et plan','Racine, référence, objectif, périmètre, plan relu et diff.'],
 ['06-workflows/prompt-et-reponse-S22.md','Demande et correction','Demande initiale, réponse V1, correction, réponse V2 ou travail manuel.'],
 ['06-workflows/journal-decisions.md','Décisions et motifs','Accords sur le plan et le commit, retour du relecteur et décision réelle.'],
 ['06-workflows/rapport-apres-action-S22.md','Résultats observés','Tests avant/après, liens, index complet, commit réel ou limite et état final.'],
 ['07-portfolio/preuve-22-atelier-numerique.md','Preuve 22','Relier objectif, action, contrôles, trace Git, limites et relecture.'],
];
