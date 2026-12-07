# Journal des décisions — S22 V2

7 décembre 2026.

Demande humaine reçue : aligner le mini-site sur les onze rubriques S21, générer le README et exécuter le prompt maître avec sa charte pour produire une V2. Cette demande lance les workflows 0 et 1 ; elle ne constitue pas une validation anticipée des objets H1/H2/H3.

| Jalon | Objet | Décision humaine | Suite |
| --- | --- | --- | --- |
| H1 | audit, matrice, plan et projet de README dans suivi | VALIDÉ par le pilote le 7 décembre 2026 | réaliser la maquette H2 |
| H2 | production-refonte-S22/maquette-H2/index.html et captures comparatives | VALIDÉ explicitement par le pilote le 7 décembre 2026 | intégration complète réalisée |
| H3 | mini-site V2 intégré, archive V1, comparaison, README et recette | VALIDÉ par le pilote le 7 décembre 2026 | commit, push et déploiement explicitement autorisés |

Décisions du coordinateur : utiliser le modèle S21 local disponible ; préserver le JSON V1 dans le support V2 ; proposer de conserver les textes des 24 vues. Ces choix restent soumis au cadrage H1.

Décision humaine H1 : message « OUI , je valied H1 , passer à la réalisation de la maquette consultable prévue par H2 ». Aucun accord H2/H3 ni instruction de publication V2 reçu.

Réalisation H2 : maquette isolée, CSS S21 repris, onze entrées, trois vues originales S22 et formulaire représentatif. Vérifications dans maquette-H2/resultats-H2.json. Adaptation proposée : panneau des traces S22 sans affiche S21 ; bandeau de statut réservé à la maquette.

## Après H2 — décision humaine reçue

Message : « JE VALIDE LA MAQUETTE H2, passer à l’intégration complète de la V2 » et souhait de conserver la version GitHub Pages pour illustrer les différences. Réponse explicite à la question de nommage : « Oui, V2 principale et V1 dans /v1/ ».

Décision appliquée : V2 — Atelier complet à la racine ; V1 — Version initiale sous /v1/ ; comparaison.html. Préparation locale réalisée. H2 n’est pas une validation H3. Aucun accord H3 ni commit/push/déploiement de la refonte consigné à ce stade.

Décisions techniques du coordinateur : conserver le schéma V1 et la clé existante, déplacer les champs sans doublon, reprendre exactement les six critères de la grille source, garder les 24 textes et notes d’origine, ajouter une note de correspondance documentaire. L’archive V1 conserve l’interface, pas les saisies du navigateur.

La modification concurrente de 02-PROMPT-MAITRE-PRODUCTION.md, observée avant intégration, est préservée et ne sera pas intégrée automatiquement à un futur commit sans relecture.

## Décision H3 et autorisation de publication — 7 décembre 2026

Message humain reçu : « Bravo l econtrôle visuel montre less deux version et la comparaison , je valide H3 et j’autorise le commit , le push et le déploiement de cette version ».

Décision appliquée : H3 VALIDÉ pour le support V2, publication autorisée ; V2 à la racine, V1 sous /v1/, comparaison conservée. Les mentions d’attente H1/H2/H3 dans les passages précédents décrivent les états historiques de la mission.

La modification concurrente de 02-PROMPT-MAITRE-PRODUCTION.md reste hors du commit de livraison. L’index entier est relu avant commit. Le résultat distant est contrôlé après le push ; aucune réussite de déploiement n’est présumée.

## Correction de portabilité du déploiement — 7 décembre 2026

Premier envoi V2 : fcd37db9a282a25e03ec32612a204ffa79ab3f7b. Workflow 47892722984 : ÉCHEC au contrôle d’empreinte V1 du CSS. Cause observée : Git normalisait les fins de ligne de l’archive Windows lors de son enregistrement ; les octets obtenus sur Linux différaient du manifeste, sans changement de contenu fonctionnel.

Correction : .gitattributes marque les deux arborescences V1 -text pour conserver leurs octets exacts. Réindexation des seules archives et vérification des blobs indexés contre toutes les empreintes du manifeste. Le contrôle d’intégrité reste strict ; aucune assertion n’est désactivée. La V1 publique reste disponible durant cette réparation.

## Publication et contrôle distant — 7 décembre 2026

Commit de refonte fcd37db, correctif de portabilité 3fd67bd. Workflow 47893029209 : build et deploy RÉUSSIS. Preuve : https://github.com/elhisse-CLPrepas/atelier-seance-22-ln-ia/actions/runs/47893029209.

V2 principale, V1 sous /v1/, comparaison.html et ressources vérifiées sur le site public : sept contrôles RÉUSSIS. Résultats structurés dans preuves-v2/resultats-deploiement.json ; captures public-V2.png et public-comparaison.png. Le CSS V1 distant respecte exactement l’empreinte archivée.

Le premier workflow 47892722984 a échoué sur les fins de ligne Git de l’archive ; .gitattributes conserve les octets des archives sur Windows/Linux. Aucune assertion d’intégrité n’a été neutralisée. Votre autorisation H3 couvre cette correction et sa publication. La modification concurrente du prompt maître reste hors commit.
