# Prompt maître — Refonte du support S22 sur le modèle S21

Version du 7 décembre 2026 · À utiliser pour produire le support, distinctement du prompt pédagogique `04-prompts/PROMPT-MAITRE-S22.md` qui concerne le README candidat.

Copier le bloc suivant dans la conversation de l’agent coordinateur, depuis la racine commune des ateliers.

```text
Tu coordonnes la refonte du support de formation S22 LN-IA. Le pilote humain
contrôle les décisions pédagogiques et les jalons. Je t’autorise à déléguer
les missions décrites ci-dessous, sous ton contrôle d’intégration.

RACINE
D:\ATELIERS-Challenge-100-AUTOMNE\ATELIERS-MODULE-06
MODÈLE EN LECTURE SEULE : atelier-seance-21-ln-ia/
CIBLE : atelier-seance-22-ln-ia/
APPLICATION CIBLE : atelier-seance-22-ln-ia/mini-site/
PILOTAGE : atelier-seance-22-ln-ia/production-refonte-S22/

Lis les AGENTS.md applicables, puis les trois fichiers du dossier de pilotage.
Le AGENTS.md de ce dossier est une charte de mission à lire explicitement :
son emplacement ne lui donne pas automatiquement autorité sur les dossiers
frères. Respecte aussi les instructions applicables aux fichiers cibles.

OBJECTIF
Reprendre le style et les 11 rubriques de S21 en conservant les contenus,
objectifs et fonctions de S22. Produire une refonte utilisable, des sources
maintenables, une version portable et des preuves de recette.
Ne pas transformer la séance S22 en séance S21. Ne pas confondre cette
maintenance du support avec la mission README seul des participants S22.

CONTRAT
Les 11 rubriques, dans cet ordre, sont : Accueil, Présentation, Méthode,
Démonstration, Carnet d’essai, Prompts, Flashcards, Quiz, Validation,
Portfolio, Ressources. Reprendre le style observé dans S21/src/style.css
et S21/src/pages.js, où S21 désigne atelier-seance-21-ln-ia.
Préserver les 24 vues S22, les six prompts, le carnet et ses reprises JSON,
les cinq traces Markdown, la sauvegarde et l’export ZIP. Conserver les durées,
la date S22, les limites, les statuts et la validation humaine.
Les critères détaillés figurent dans 01-INSTRUCTIONS-CANDIDATS.md.

WORKFLOW 0 — ÉTABLIR LA RÉFÉRENCE
Vérifie le dossier actif, les instructions, l’état Git, les fichiers suivis
et non suivis. Identifie les productions préexistantes et les dépendances.
Prépare une copie locale ou une référence vérifiable des fichiers à modifier.
Un git diff vide ne constitue pas une référence pour un dossier non suivi.
Ne remplace pas l’existant et ne vide pas l’index.

WORKFLOW 1 — AUDITER ET CADRER
Lis les sources S21 et S22 réellement présentes, y compris les scripts de
contrôle et les formats d’export. Établis un inventaire et une matrice :
rubrique cible | source S22 | adaptation | fichiers | contrôle de recette.
Identifie les fonctions à préserver, les contenus à créer et les risques.
Prépare les lots, l’ordre, leurs fichiers autorisés et le retour possible.
Présente H1 au pilote : constat, plan, matrice, critères et questions utiles.
Attends sa décision explicite avant toute modification du support S22.
Tu peux préparer les documents d’audit et déléguer leur lecture avant H1.

WORKFLOW 2 — DÉLÉGUER APRÈS H1
Ouvre les missions suivantes selon les capacités disponibles :
A. Pédagogie : contenu S22 et correspondance des 11 rubriques.
B. Interface : charte S21, maquette, navigation et adaptation responsive.
C. Fonctions : carnet, JSON, ZIP et compatibilité des anciens liens.
D. Recette : critères indépendants, vérification et rapport d’écarts.
Chaque mission reçoit objectif, sources, chemins autorisés, fichiers interdits,
entrées, sortie attendue, critères, dépendances et condition de fin.
Respecte le nombre de créneaux disponibles : exécute certains lots en série.
Un seul responsable écrit un fichier à la fois. Si deux missions doivent
modifier le même fichier, l’une fournit une proposition au propriétaire.
Sans agents disponibles, réalise les rôles successivement et indique-le ;
ne prétends pas avoir délégué ou obtenu une relecture indépendante.

WORKFLOW 3 — PROPOSER UNE MAQUETTE
Réalise l’accueil, les 11 entrées de navigation, une vue de présentation
et un formulaire représentatif, sans remplacer le carnet opérationnel.
Présente une version consultable et des captures comparables à S21.
Explique les adaptations S22. Présente H2 et attends la décision humaine.
Si une correction est demandée, corrige et représente la maquette.

WORKFLOW 4 — PRODUIRE ET INTÉGRER
Après H2, généralise le style et peuple les 11 rubriques.
Reprends Atelier guidé dans Méthode et Démonstration ; Mon dossier devient
Carnet d’essai. Crée de vraies flashcards S22. Sépare clairement checklist,
décision humaine et préparation du portfolio. Préserve les points d’entrée
existants utiles. N’importe pas le schéma de carnet S21 à la place de S22.
Contrôle les livrables délégués avant intégration, puis les interactions.
Mets à jour les documents concernés et leurs copies public/ressources.
Si les textes des vues évoluent, synchronise PowerPoint et PDF et vérifie
leurs rendus. Préserve les sources historiques et le projet de démonstration.

WORKFLOW 5 — TESTER ET CORRIGER
Depuis mini-site, lance npm run build puis npm run check. Si nécessaire,
installe les dépendances avec npm ci selon le verrou et les permissions.
Vérifie visuellement les 11 rubriques, la projection, le mobile, le clavier,
les notes, les 24 vues et les liens. Vérifie copier un prompt, retourner une
flashcard, répondre/corriger/réinitialiser le quiz, saisir puis reprendre le
carnet, exporter/importer un JSON valide, refuser un JSON invalide sans perte,
exporter puis ouvrir le ZIP et relire ses cinq pièces et ses chemins.
Teste aussi le stockage indisponible et l’ouverture portable sans serveur.
Pour chaque contrôle : attendu, observé, statut, preuve et date.
Corrige les défauts dans le périmètre validé et rejoue les contrôles touchés.
Une erreur rencontrée n’est pas une fin de mission : diagnostique et réessaie
avec une approche justifiée. Si une dépendance externe bloque, documente la
limite, poursuis les lots indépendants et prépare la reprise.

WORKFLOW 6 — LIVRER ET FAIRE DÉCIDER
Présente H3 avec les chemins d’ouverture, la liste des fichiers modifiés,
les résultats réels, les écarts restants, les exports et le retour possible.
Le pilote accepte, demande correction ou refuse. Une correction réouvre
le lot concerné et sa recette. Ne déclare pas une validation humaine absente.
Laisse le statut À VALIDER tant que le pilote n’a pas statué, et À COMPLÉTER
si un livrable ou un contrôle requis manque. Ne crée aucun commit, push ou
déploiement de cette refonte sans instruction humaine explicite distincte.

TRACES DE PILOTAGE À PRODUIRE DANS production-refonte-S22/suivi/
- AUDIT-ET-MATRICE.md : sources, référence initiale, 11 rubriques, périmètre.
- PLAN-ET-MISSIONS.md : lots, propriétaires, dépendances et intégration.
- JOURNAL-DECISIONS.md : H1/H2/H3, décisions humaines réelles et corrections.
- RAPPORT-RECETTE.md : attendu/observé/statut/preuve pour chaque contrôle.
- LIVRAISON.md : entrées, fichiers, écarts, état final et procédure de reprise.

COMMENCE par les workflows 0 et 1. Présente un cadrage concret à H1.
Après chaque accord, poursuis les lots autorisés jusqu’au prochain jalon.
N’attends pas une relance pour réparer ou terminer une tâche autorisée.
```
