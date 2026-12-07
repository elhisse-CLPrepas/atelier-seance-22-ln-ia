from pathlib import Path
import json
root=Path.cwd();suivi=root/'production-refonte-S22/suivi'
p=root/'.gitattributes';p.write_bytes(b'# Conserver les octets exacts des archives sur Windows et Linux.\nmini-site/public/v1/** -text\nmini-site/dist/v1/** -text\n')
p=suivi/'LIVRAISON.md';s=p.read_text(encoding='utf-8');s=s.replace('Son résultat réel reste consultable dans les Actions du dépôt ; la vérification distante intervient après ce commit.','Déploiement RÉUSSI : workflow 47893029209, commit 3fd67bd2bed24e968d04d20868c6d1633ea8eb58. Sept contrôles publics ont réussi après publication (voir preuves-v2/resultats-deploiement.json).');s+='''
## Publication effectivement vérifiée — 7 décembre 2026

- V2 : https://elhisse-clprepas.github.io/atelier-seance-22-ln-ia/ — HTTP 200, onze rubriques et statut H3 visibles.
- V1 : https://elhisse-clprepas.github.io/atelier-seance-22-ln-ia/v1/ — HTTP 200, sept rubriques et bandeau de version conservée.
- Comparaison : https://elhisse-clprepas.github.io/atelier-seance-22-ln-ia/comparaison.html — HTTP 200, accès aux deux versions testé.

Les PDF V1/V2 et le README V2 sont accessibles. L’empreinte du CSS V1 distant correspond au manifeste. Captures : preuves-v2/public-V2.png et public-comparaison.png.

Premier workflow 47892722984 en échec : normalisation Git des fins de ligne de l’archive. Correction dans .gitattributes, contrôle strict conservé et workflow 47893029209 réussi. Le commit fcd37db livre la refonte ; 3fd67bd corrige sa portabilité. La clôture documentaire consigne ces résultats sans modifier l’application.

La seule modification locale extérieure à la livraison reste production-refonte-S22/02-PROMPT-MAITRE-PRODUCTION.md, préservée hors des commits de cette mission.
''';p.write_text(s,encoding='utf-8')
for name in ['JOURNAL-DECISIONS.md','RAPPORT-RECETTE.md']:
 p=suivi/name;s=p.read_text(encoding='utf-8');s+='''
## Publication et contrôle distant — 7 décembre 2026

Commit de refonte fcd37db, correctif de portabilité 3fd67bd. Workflow 47893029209 : build et deploy RÉUSSIS. Preuve : https://github.com/elhisse-CLPrepas/atelier-seance-22-ln-ia/actions/runs/47893029209.

V2 principale, V1 sous /v1/, comparaison.html et ressources vérifiées sur le site public : sept contrôles RÉUSSIS. Résultats structurés dans preuves-v2/resultats-deploiement.json ; captures public-V2.png et public-comparaison.png. Le CSS V1 distant respecte exactement l’empreinte archivée.

Le premier workflow 47892722984 a échoué sur les fins de ligne Git de l’archive ; .gitattributes conserve les octets des archives sur Windows/Linux. Aucune assertion d’intégrité n’a été neutralisée. Votre autorisation H3 couvre cette correction et sa publication. La modification concurrente du prompt maître reste hors commit.
''';p.write_text(s,encoding='utf-8')
p=suivi/'PLAN-ET-MISSIONS.md';s=p.read_text(encoding='utf-8');s+='\n## Clôture après H3\n\nH3 validé par le pilote ; commit, push et publication autorisés puis réalisés. V2, V1 et comparaison vérifiées en ligne. Correction de portabilité archivée dans le journal. Livrable du support VALIDÉ PAR LE PILOTE ; aucune validation de travail candidat n’est déduite.\n';p.write_text(s,encoding='utf-8')
p=suivi/'manifeste-v2.py';s=p.read_text(encoding='utf-8').replace("'COMMENCER-ICI.html','AGENTS.md','.github/workflows/pages.yml'","'COMMENCER-ICI.html','AGENTS.md','.gitattributes','.github/workflows/pages.yml'");p.write_text(s,encoding='utf-8')
