# Plan et missions — S22 V2

Statut : H1 VALIDÉ ; lot B maquette isolée réalisé, H2 À EXAMINER. Production intégrée en attente H2.

| Lot | Responsable et propriété | Fichiers autorisés | Dépendance / sortie et fin |
| --- | --- | --- | --- |
| 0 — audit | coordinateur | suivi uniquement | H1 : référence, matrice, risques et plan examinables |
| A — pédagogie | agent à affecter après H1 ; propositions sans écriture dans main.js | document de proposition dans suivi | contenus S22 pour onze rubriques, sources, critères ; relecture coordinateur |
| B — maquette | coordinateur, propriétaire interface | maquette isolée dans suivi ; main.js/style.css seulement après accord sur lot | après H1 : accueil, navigation, une vue, formulaire ; H2 et captures comparables |
| C — fonctions | agent à affecter, proposition au propriétaire main.js | suivi pour audit ; code du lot attribué explicitement après H2 | schéma V1, anciennes ancres, écouteurs, JSON et ZIP préservés |
| D — intégration | coordinateur | mini-site/src, tools, README, COMMENCER-ICI et documents concernés | après H2, onze rubriques complètes, README V2, ressources synchronisées |
| E — recette | agent à affecter puis vérification coordinateur | rapport et preuves dans suivi | après intégration ; tests techniques et interactions, défauts corrigés ; H3 |

Chaque affectation précisera identifiant, sources, chemins, exclusions, livrable, contrôles et fin. Un seul propriétaire par fichier ; aucun agent ne délègue. Trois créneaux délégués au maximum et missions séquencées.

Tentative de délégation lecture seule audit_fonctions avant H1 : agent sans outil de lecture accessible, aucun fichier modifié. Audit réalisé par le coordinateur ; aucune relecture indépendante revendiquée.

Exclusions : modèle S21 en lecture seule ; sources historiques, projet-exercice et données candidat préservés. Aucun commit, push ou déploiement V2 sans instruction distincte. Préserver l’index et les travaux préexistants.

Retour : référence Git 78d084f, restauration sélective après comparaison, aucun reset global. Production hors dist ; dist régénéré après synchronisation des ressources.

Lot B effectivement réalisé par le coordinateur dans production-refonte-S22/maquette-H2 uniquement. Aucun fichier opérationnel mini-site modifié. Recette de la maquette réalisée en série par le coordinateur ; aucune relecture indépendante revendiquée.

## Exécution après H2

H2 validé explicitement. Coordinateur propriétaire de src/main.js, pages.js, navigation.js, complements.js, style.css, data.js, tools/check.mjs et de la documentation. Missions C/D techniques réalisées en série par le coordinateur. Agent contenus_v2 : mission A de proposition pédagogique puis critique de la répartition, sans écriture de code, sans délégation et sans validation humaine. Les propositions ont été confrontées à la grille source : conservation des six critères plutôt que création d’une grille différente.

Lots intégration, archive V1, comparaison, documentation et recette terminés pour examen H3. Attente de décision H3 ; aucun commit/push/déploiement de la refonte à ce stade.

## Clôture après H3

H3 validé par le pilote ; commit, push et publication autorisés puis réalisés. V2, V1 et comparaison vérifiées en ligne. Correction de portabilité archivée dans le journal. Livrable du support VALIDÉ PAR LE PILOTE ; aucune validation de travail candidat n’est déduite.
