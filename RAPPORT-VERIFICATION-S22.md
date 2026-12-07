# Rapport de vérification — Atelier S22 LN-IA

Version 1.0 — 7 décembre 2026

## Périmètre

Ce rapport concerne le pack de formation livré. Les dossiers de preuve des candidats restent à renseigner pendant l’atelier.

Le contenu suit le module 06 du dépôt Challenge, les décisions S22 consolidées en août et le relais S21 de décembre. Le thème, le calendrier, les codes de prompts et les pièces de preuve ont été comparés entre les supports.

## Contrôles réalisés

| Élément | Vérification | Résultat |
| --- | --- | --- |
| Présentation | 24 diapositives, 24 pages de commentaires, import du PowerPoint et contrôle de sa structure | Réussi |
| Rendu de la présentation | Relecture visuelle des 24 diapositives et PDF de 24 pages | Réussi |
| Documents formateur | Conducteur Word, PDF de 8 pages, version Markdown et corrigé cohérents | Réussi |
| Documents candidat | Fiche Word, PDF de 4 pages, grille et modèles cohérents | Réussi |
| Mini-site | Construction de la version distribuable et contrôle des ressources | Réussi |
| Navigation | Sept rubriques, 24 vues, navigation clavier et mode projection | Réussi |
| Affichage | Largeur bureau et largeurs de 390 et 768 pixels | Aucun débordement relevé |
| Carnet | Sauvegarde, rechargement et conservation séparée de la réponse initiale et de la correction | Réussi |
| Reprise JSON | Import valide, annulation du remplacement et refus d’un fichier invalide | Réussi |
| Conflit entre onglets | Détection d’une sauvegarde concurrente sans écrasement silencieux | Réussi |
| Stockage indisponible | Saisie et téléchargement JSON restent disponibles | Réussi |
| Sauvegarde illisible | Donnée brute conservée et récupérable | Réussi |
| Export candidat | ZIP lisible avec cinq pièces Markdown, un JSON et un guide de reprise | Réussi |
| Cohérence des déclarations | Observation requise pour un test réussi, référence et message requis pour un commit déclaré réalisé | Réussi |
| Quiz | Réponses et explications affichées | Réussi |
| Ouverture directe | Consultation du mini-site et saisie depuis le fichier HTML portable | Réussi |
| Démonstration | Chargement HTTP, chemins, syntaxe JavaScript, bouton et activation au clavier | Réussi |
| Exercice Git | Dans une copie de test, état initial du README enregistré puis modification limitée au README, index relu et commit local créé | Réussi |
| Liens du pack | Entrée HTML et ressources locales disponibles | Réussi |

## Environnement utilisé

La recette interactive a été exécutée dans Chromium 158. Le mini-site a été construit avec Node.js 24 et la version de Vite fixée dans le fichier de dépendances. Le cas de démonstration a été vérifié avec Python, Git local et un serveur HTTP lié à l’adresse 127.0.0.1.

Les documents ont été contrôlés par rendu PDF. La structure du PowerPoint et son import ont été vérifiés, puis ses diapositives ont été relues visuellement. L’ouverture native dans PowerPoint, Word, Safari, Firefox et Edge n’a pas fait partie de cette recette.

## Décisions pédagogiques conservées

- 90 minutes de socle et 30 minutes facultatives.
- Une mission limitée au README de la copie de projet.
- Un état initial lisible avant de demander la modification.
- Une relecture de tout l’index avant le commit local.
- Une grille qualitative et une décision de validation humaine.
- Une démonstration fictive explicitement distincte du projet Module 05 du candidat.
- Des statuts séparés pour les tests et pour la réalisation du commit.

## Relecture du formateur

Le pack est prêt pour la relecture pédagogique. Le formateur précise l’horaire, confirme le projet utilisé par le groupe et ajuste la durée selon les acquis observés en S21.

Les résultats de cette recette ne remplacent pas les contrôles que chaque candidat doit effectuer sur son propre projet. La preuve 22 contient les résultats réellement observés pendant son travail.

Les sources et les choix de cette édition figurent dans [SOURCES-ET-DECISIONS.md](06-references/SOURCES-ET-DECISIONS.md).
