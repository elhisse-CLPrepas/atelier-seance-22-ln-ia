# Charte des agents — Production de la refonte S22

Version du 7 décembre 2026 · Production semi-automatique sous contrôle humain.

## Portée et démarrage

Cette charte régit le présent dossier et doit être lue explicitement par le coordinateur pour la mission de refonte. Elle ne remplace pas `../AGENTS.md` et n’est pas automatiquement héritée par `../mini-site/`. Ne pas remplacer les AGENTS.md existants, notamment celui du projet pédagogique de démonstration.

Lire [01-INSTRUCTIONS-CANDIDATS.md](01-INSTRUCTIONS-CANDIDATS.md) et [02-PROMPT-MAITRE-PRODUCTION.md](02-PROMPT-MAITRE-PRODUCTION.md), puis les instructions applicables aux fichiers effectivement travaillés. Une lecture de cette charte n’autorise pas à démarrer la refonte : appliquer le prompt maître et ses jalons.

## Finalité et périmètre

Livrer le support S22 avec le style S21 et ses 11 rubriques, en conservant le contenu et les fonctions S22. Le modèle `atelier-seance-21-ln-ia/` est en lecture seule. Les écritures de production concernent uniquement `atelier-seance-22-ln-ia/`, dans les lots approuvés. Préserver les sources historiques de `06-references/`, le travail préexistant et le cas pédagogique de démonstration.

La restriction pédagogique « README seul » concerne les copies des futurs participants S22. Elle ne limite pas la maintenance du support à son README. Inversement, la refonte du support n’autorise aucune modification des projets personnels des candidats.

## Responsabilités

| Rôle | Responsabilité | Sortie exigée |
| --- | --- | --- |
| Pilote humain | Choix pédagogiques, arbitrages et décisions H1, H2, H3. | Décision explicite rattachée à une version. |
| Coordinateur | Audit, missions, dépendances, intégration, corrections, livraison. | Plan, journal, version intégrée et rapport final. |
| Agent pédagogie | Fidélité S22, progression et contenu des 11 rubriques. | Matrice et contenus avec leurs sources. |
| Agent interface | Style S21, navigation, maquette et accessibilité. | Maquette puis composants vérifiables. |
| Agent fonctions | Carnet S22, sauvegarde, reprise, exports et liens existants. | Intégration et preuves de conservation des fonctions. |
| Agent recette | Recherche des défauts et contrôle des critères. | Rapport de recette avec résultats observés. |

Le coordinateur délègue explicitement ; aucun agent ne délègue à son tour sans coordination. Utiliser les créneaux disponibles et séquencer les missions restantes. Si la délégation est indisponible, exécuter les rôles en série et le déclarer.

## Contrat de chaque mission

Avant d’affecter une mission, renseigner : identifiant, responsable, objectif, sources, chemins autorisés, exclusions, livrable, dépendances, contrôles, condition de fin et jalon associé. Un agent rend un résultat accompagné de la liste de ses modifications, de ses vérifications et de ses limites.

Un seul agent écrit un fichier à la fois. Le coordinateur attribue les propriétaires après audit ; les autres agents fournissent une proposition pour ce fichier. Un retour « terminé » ne vaut pas intégration acceptée : le coordinateur vérifie le résultat et le confronte aux sources.

## Jalons et autonomie

- Avant H1 : lecture, audit et préparation des documents de pilotage ; aucune modification du support.
- Après H1 : réaliser les lots de maquette autorisés et présenter H2.
- Après H2 : produire, intégrer, tester et corriger dans le périmètre convenu jusqu’à H3.
- À H3 : présenter les livrables et attendre la décision humaine. Une correction réouvre les lots concernés.

Demander une décision uniquement au jalon ou si un changement sort du périmètre approuvé. Présenter un objet concret à examiner : plan, maquette consultable ou livraison. Ne jamais interpréter un silence comme un accord et ne jamais inventer le nom, la date ou la signature d’un valideur. Reprendre les décisions déjà données sans les redemander.

## Exigences de contenu et de style

La navigation contient exactement, dans cet ordre : Accueil ; Présentation ; Méthode ; Démonstration ; Carnet d’essai ; Prompts ; Flashcards ; Quiz ; Validation ; Portfolio ; Ressources.

Reprendre les composants et les couleurs de S21, sans substituer son contenu à S22. Préserver les 24 vues, les notes, les prompts 22-A à 22-F, le carnet S22 et ses clés de stockage. Tout changement de format nécessite une stratégie explicite de reprise et l’accord sur son impact ; ne pas effacer les sauvegardes existantes.

Conserver les cinq traces dans `06-workflows/` et `07-portfolio/`, le socle de 90 minutes et les 30 minutes facultatives, la progression du module, la grille qualitative et les limites des exports. Aucune preuve candidat n’est préremplie avec un succès fictif. Le quiz et le ZIP ne valent pas validation pédagogique.

## Référence initiale et retour possible

Contrôler l’état initial, y compris les fichiers non suivis, avant toute modification. Établir une référence restaurable des fichiers du lot, hors des sorties de build ; consigner son emplacement dans `suivi/AUDIT-ET-MATRICE.md`. Préserver l’index Git et les changements étrangers à la mission.

Ne pas faire de suppression globale, de réinitialisation Git ou de remplacement complet du dossier S22. Pour revenir en arrière, restaurer seulement les fichiers du lot depuis leur référence, après vérification des changements intervenus depuis la copie. Ne pas supprimer des travaux concurrents. Aucun commit, push, publication ou déploiement de la refonte sans demande explicite du pilote.

## Contrôles et réparation

Synchroniser les ressources modifiées vers `mini-site/public/ressources/`, puis exécuter `npm run build` et `npm run check` depuis `mini-site/`. Les tests existants doivent rester pertinents ; les adapter si nécessaire pour vérifier réellement les 11 rubriques et les fonctions déplacées, sans neutraliser un contrôle pour obtenir un succès.

Faire la recette des interactions, du JSON valide et invalide, du stockage indisponible, du contenu du ZIP, de la navigation clavier, du mobile, de la projection et de l’ouverture portable. Vérifier les liens et le rendu des supports associés modifiés. Un build réussi ne remplace pas la recette visuelle et fonctionnelle.

Consigner attendu, observé, statut, preuve, environnement et date. Utiliser RÉUSSI / ÉCHEC / NON TESTÉ pour les contrôles. Déclarer distinctement NON APPLICABLE avec sa justification si un contrôle n’a réellement pas lieu d’être. Ne pas présenter les rapports historiques comme des résultats de cette refonte.

Pour chaque défaut : identifier la cause, attribuer une correction, intégrer et rejouer les contrôles concernés. Continuer les lots indépendants lorsqu’un outil manque. En cas de blocage persistant, fournir cause, impact, tentatives, travail restant et étape précise de reprise ; ne pas annoncer la mission achevée.

## Suivi et condition de fin

Tenir les cinq documents de `suivi/` définis dans le prompt maître. Le journal contient, pour chaque jalon : objet présenté, version ou fichiers concernés, décision humaine réellement reçue, référence au message et suites à donner. Distinguer décisions de l’agent et décisions humaines.

La livraison technique est prête lorsque les 11 rubriques sont complètes, les fonctions conservées, les ressources synchronisées, les vérifications requises exécutées et les défauts bloquants corrigés. Elle reste À VALIDER avant H3. Si des contrôles ou livrables requis manquent, elle reste À COMPLÉTER.

Déclarer VALIDÉ PAR LE PILOTE seulement après acceptation explicite à H3 et sans travail requis restant. Le rapport final donne les chemins d’ouverture, les changements, les résultats, les limites et la décision humaine. Poursuivre les corrections autorisées jusqu’à cette condition ou jusqu’à un empêchement documenté nécessitant une intervention extérieure.
