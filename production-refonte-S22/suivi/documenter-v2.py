from pathlib import Path
import shutil,json
root=Path.cwd();p=root/'README.md';s=p.read_text(encoding='utf-8-sig');s=s.replace('# Atelier S22 — LN-IA','# Atelier S22 — LN-IA — Mini-site V2',1).replace('Version 1.0, préparée le 7 décembre 2026. Support à relire par le formateur.','Version 2.0 du mini-site, préparée le 7 décembre 2026. Refonte technique à valider à H3 ; décision pédagogique réservée au relecteur humain.').replace('ou Atelier guidé pour pratiquer','ou Méthode et Démonstration pour pratiquer').replace('Utilisez Mon dossier','Utilisez Carnet d’essai');s=s[:s.index('## Publication GitHub Pages')]+'''## Production du support et exercice candidat

La refonte du support concerne son interface, sa navigation, ses ressources et ses contrôles. Elle est distincte de l’exercice des participants, qui reste limité au README de leur propre copie pédagogique. Aucun projet personnel n’est modifié par la production du support.

## Onze rubriques

Accueil ; Présentation ; Méthode ; Démonstration ; Carnet d’essai ; Prompts ; Flashcards ; Quiz ; Validation ; Portfolio ; Ressources.

Méthode reprend le parcours de l’ancien Atelier guidé. Démonstration expose le cas fictif et son guide. Mon dossier devient Carnet d’essai ; la checklist et la décision humaine sont dans Validation, la préparation des cinq traces dans Portfolio. L’ancienne ancre `#atelier` reste compatible. Les 24 vues, leurs notes et les six prompts 22-A à 22-F sont conservés.

La version du mini-site est V2 ; le schéma JSON du carnet reste V1 et sa clé de stockage reste `ln-ia-s22-carnet-v1`. Les sauvegardes existantes sont reprises sans migration de format. Les champs ne sont pas dupliqués entre les rubriques.

## Versions et GitHub Pages

Organisation demandée : **V2 — Atelier complet** à l’adresse principale ; **V1 — Version initiale** dans `/v1/`.

- V2 : https://elhisse-clprepas.github.io/atelier-seance-22-ln-ia/
- V1 : https://elhisse-clprepas.github.io/atelier-seance-22-ln-ia/v1/
- Comparaison : https://elhisse-clprepas.github.io/atelier-seance-22-ln-ia/comparaison.html

La V2 est préparée localement pour H3 ; ces adresses ne prouvent pas son déploiement. Voir le statut réel dans [la livraison V2](production-refonte-S22/suivi/LIVRAISON.md).

La V1 est figée depuis le commit publié `78d084f2bfe9ae8db75cb6e7a0e81eb0050db9b7`, dans `mini-site/public/v1`. Son contenu applicatif et ses ressources sont conservés ; ses deux entrées portent un bandeau de version et un lien vers V2. Le manifeste `ARCHIVE.json` consigne la source et les empreintes d’origine. Ne pas régénérer la V1 à partir de la V2.

Les versions partagent le stockage du carnet sur une même origine de navigateur. Télécharger le JSON avant une comparaison ; les protections contre les conflits entre onglets restent actives. Déplacer l’URL du site vers un autre domaine ne transfère pas le stockage : utiliser l’import JSON.

Le workflow `.github/workflows/pages.yml` construit et contrôle le mini-site avant chaque publication depuis `main`. Il publie `mini-site/dist`, qui contient aussi la V1 et la page de comparaison. L’accord H2 porte sur le style ; H3 porte sur la livraison intégrée. Aucun résultat candidat ni validation humaine n’est inventé.

## Documents et recette V2

Les supports PowerPoint, PDF et Word conservent le contenu pédagogique S22 original. Les textes des 24 vues restent inchangés, y compris leur mention d’édition initiale. La [note V2](NOTE-V2.md) explique la correspondance des rubriques et les versions ; sa copie est disponible dans Ressources avec le README V2. Les changements de texte des vues demanderaient aussi une révision du PowerPoint et du PDF.

L’entrée locale reste `COMMENCER-ICI.html`. Après construction : V2 dans `mini-site/dist/ouvrir-sans-installation.html`, V1 dans `mini-site/dist/v1/ouvrir-sans-installation.html`, comparaison dans `mini-site/dist/comparaison.html`. Conserver les dossiers complets.

Le pilotage, les décisions H1/H2/H3, les captures et les résultats de recette sont dans `production-refonte-S22/suivi/`. Une recette technique n’est pas une validation pédagogique.
''';p.write_text(s,encoding='utf-8')
note='''# Repères V2 — Support S22

7 décembre 2026 — Refonte technique à valider à H3. Les décisions pédagogiques restent humaines.

## Même séance, onze rubriques

Le mini-site V2 reprend le style S21 : bleu nuit, or, papier, bandeau, navigation latérale claire, cartes et panneau des livrables. Il conserve la séance S22 : 7 décembre 2026, horaire à préciser, 90 minutes de socle et 30 facultatives.

| Repère du support initial | Accès V2 |
| --- | --- |
| Vue d’ensemble | Accueil |
| Présentation | Présentation : 24 vues et notes inchangées |
| Atelier guidé | Méthode et Démonstration ; ancienne ancre atelier compatible |
| Mon dossier | Carnet d’essai |
| Contrôles de complétude et relecture du dossier | Validation |
| Export et préparation de la preuve | Carnet d’essai et Portfolio |
| Vérifier mes repères | Quiz |
| Réviser | Flashcards et Quiz |
| Documents | Ressources |

Les six prompts sont conservés. La grille qualitative reprend les six critères du document Checklist-grille-S22.md. La demande, la réponse initiale, la correction et la réponse finale restent distinctes. Les cinq traces utilisent 06-workflows et 07-portfolio. Un export ou un quiz ne vaut pas validation.

## Deux versions comparables

V2 — Atelier complet : racine du site. V1 — Version initiale : /v1/. Page comparaison : comparaison.html. La V1 est issue du commit 78d084f et reste figée, avec un bandeau d’identification et un lien vers V2. Les deux versions utilisent le même format JSON et le même stockage sur une même origine. Sauvegarder le JSON avant les essais comparatifs.

Le texte des vues et des supports pédagogiques originaux PowerPoint/PDF/Word n’est pas modifié. La mention V1.0 de certaines vues décrit cette édition pédagogique ; la version V2 désigne ici l’interface et son organisation. La navigation nouvelle est documentée dans cette note et le README. Les ressources historiques ne valent pas validation automatique de la refonte.

## Deux missions distinctes

L’équipe de production maintient le support. Les participants modifient uniquement README.md de leur copie pédagogique. Leur socle se termine par un commit local contrôlé et une preuve ; le distant reste un prolongement.

## Statuts honnêtes

Contrôles : RÉUSSI / ÉCHEC / NON TESTÉ. Commit : RÉALISÉ / NON RÉALISÉ / BLOQUÉ. Si Git est absent, la partie Git du socle reste à reprendre. Le carnet exporte cinq Markdown, un JSON et un guide ; ajouter projet et captures séparément.
'''
(root/'NOTE-V2.md').write_text(note,encoding='utf-8')
public=root/'mini-site/public/ressources'
shutil.copyfile(root/'README.md',public/'README-V2.md');shutil.copyfile(root/'NOTE-V2.md',public/'NOTE-V2.md');shutil.copyfile(root/'05-demonstration/GUIDE-DEMO.md',public/'GUIDE-DEMO.md');shutil.copyfile(root/'03-candidat/Checklist-grille-S22.md',public/'Checklist-grille-S22.md')
p=root/'COMMENCER-ICI.html';s=p.read_text(encoding='utf-8-sig').replace('Entrer dans l’atelier S22','Entrer dans la V2 — Atelier complet').replace('V1.0, support à relire par le formateur','V2, refonte à valider à H3').replace('<h2>Accéder directement aux supports</h2>','<p><a href="mini-site/dist/v1/ouvrir-sans-installation.html">V1 — Version initiale (7 rubriques)</a> · <a href="mini-site/dist/comparaison.html">Comparer V1 et V2</a></p><h2>Accéder directement aux supports</h2>');p.write_text(s,encoding='utf-8')
p=root/'mini-site/index.html';s=p.read_text(encoding='utf-8-sig').replace('<title>Atelier S22 | LN-IA</title>','<title>Atelier S22 V2 | LN-IA</title>');p.write_text(s,encoding='utf-8')
print('Documentation V2 et ressources synchronisées')
