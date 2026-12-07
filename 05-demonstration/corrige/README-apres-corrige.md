# Mon atelier numérique

## Objectif

Ce mini-site LN-IA présente trois habitudes de travail : nommer les fichiers, relire un changement et conserver une preuve.

Il sert de cas fictif de remplacement pour la séance 22 du Challenge 100 Jours. La mission consiste à améliorer ce README en préservant les autres fichiers du projet.

## Public

Candidats découvrant VS Code, un assistant de code et Git local.

## Fichiers

| Chemin | Rôle |
|---|---|
| [index.html](index.html) | Page d'accueil et contenu |
| [css/styles.css](css/styles.css) | Présentation mobile et bureau |
| [js/app.js](js/app.js) | Affichage et masquage du conseil |
| [docs/fiche-projet.md](docs/fiche-projet.md) | Description factuelle du cas |
| [AGENTS.md](AGENTS.md) | Règles de la mission de l'assistant |

## Lancement local

Ouvrir la racine `projet-exercice` dans VS Code. Ouvrir un terminal à cette racine.

Sous Windows, si le lanceur Python `py` est disponible :

```powershell
py -m http.server 8000 --bind 127.0.0.1
```

Sinon, si la commande `python` est disponible :

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Ouvrir <http://127.0.0.1:8000/> dans le navigateur. Garder le terminal ouvert pendant la consultation. Arrêter le serveur avec Ctrl+C.

## Contrôles

| Manipulation | Résultat attendu |
|---|---|
| Ouvrir la page | Le titre et les trois cartes sont visibles |
| Cliquer sur « Afficher un conseil » | Le conseil apparaît et le bouton devient « Masquer le conseil » |
| Cliquer sur « Masquer le conseil » | Le conseil disparaît |
| Atteindre le bouton avec Tab puis appuyer sur Entrée | Le bouton fonctionne au clavier |
| Réduire la largeur de la fenêtre | Les cartes se placent les unes sous les autres |
| Relire les chemins ci-dessus | Ils correspondent aux fichiers présents |

Ces résultats sont attendus. La personne qui réalise les contrôles renseigne les résultats observés dans sa preuve 22.

## Limites

Ce cas n'est pas une copie de la PWA originale du Module 05. Il ne collecte aucune donnée et ne contient ni compte utilisateur ni base de données. L'état du conseil n'est pas conservé au rechargement.

## Prochaine action

Relire le diff du README, vérifier les fichiers protégés et préparer un commit local limité. Conserver le prompt, les résultats de contrôle et la décision humaine dans le dossier de preuve du candidat.
