# Mission S22 — Documentation limitée

## Objectif

Améliorer `README.md` pour qu'une autre personne puisse comprendre, lancer et contrôler ce mini-site fictif.

## Sources à lire

- `README.md`
- `docs/fiche-projet.md`
- `index.html`
- `css/styles.css`
- `js/app.js`

## Périmètre

Le seul fichier à modifier est `README.md`.

Tous les autres fichiers sont protégés, y compris ce fichier `AGENTS.md`. Ne pas créer de fichier supplémentaire dans le projet. Ne pas supprimer, déplacer ou renommer de fichier.

## Méthode

1. Lire les sources et distinguer les faits observés des informations manquantes.
2. Proposer un plan limité au README.
3. Appliquer le plan lorsque le pilote autorise cette étape.
4. Relire le résultat et signaler les contrôles effectués.
5. Présenter un rapport dans la conversation. Le candidat le conserve hors du projet.

## Contrôles disponibles

Un serveur HTTP local peut être lancé depuis la racine du projet avec `py -m http.server 8000 --bind 127.0.0.1` sous Windows si le lanceur Python `py` est installé. Sinon utiliser `python -m http.server 8000 --bind 127.0.0.1` si la commande `python` est disponible.

Le contrôle navigateur porte sur la page, le bouton de conseil et le clavier. Le script `../controle/verifier_demo.py` peut vérifier les liens locaux, les empreintes des fichiers protégés et le README selon sa phase. Exécuter uniquement les contrôles autorisés.

## Git et actions distantes

Le pilote prépare Git local dans la copie d'exercice. Aucun commit n'est automatique. Ne pas ajouter de remote, lancer de push ni publier. Ne pas effacer ni modifier un index Git déjà rempli. Expliquer toute commande proposée avant son exécution.

## Fini lorsque

Le README décrit l'objectif, les fichiers, le lancement local, les contrôles et les limites. Aucun autre fichier n'a changé. Les tests non exécutés restent indiqués comme tels. Le candidat comprend le changement et décide de son statut.
