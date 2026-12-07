from pathlib import Path
import shutil
root=Path.cwd()
replacements={
 'README.md': [('Refonte technique à valider à H3','Refonte du support validée par le pilote à H3 le 7 décembre 2026'),('La V2 est préparée localement pour H3 ; ces adresses ne prouvent pas son déploiement. Voir le statut réel dans [la livraison V2](production-refonte-S22/suivi/LIVRAISON.md).','H3 est validé et la publication est autorisée par le pilote le 7 décembre 2026. Le déploiement est assuré par GitHub Actions ; son résultat effectif est vérifiable dans les Actions du dépôt et dans la livraison V2.')],
 'NOTE-V2.md':[('Refonte technique à valider à H3','Refonte du support validée à H3 par le pilote le 7 décembre 2026')],
 'COMMENCER-ICI.html':[('V2, refonte à valider à H3','V2, support validé à H3 le 7 décembre 2026')],
 'mini-site/src/data.js':[("V2 — Atelier complet · À relire par le formateur","V2 — Atelier complet · Support validé à H3 le 7 décembre 2026")],
 'mini-site/src/pages.js':[('V2 — Atelier complet · À relire','V2 — Atelier complet')],
 'production-refonte-S22/suivi/manifeste-v2.py':[('PRÊT POUR EXAMEN H3 — À VALIDER','VALIDÉ PAR LE PILOTE À H3 — PUBLICATION AUTORISÉE')],
 'production-refonte-S22/suivi/RAPPORT-RECETTE.md':[('Statut technique : PRÊT POUR EXAMEN H3. Décision du pilote : EN ATTENTE.','Statut technique : RECETTE RÉUSSIE. Décision du pilote : H3 VALIDÉ le 7 décembre 2026 ; commit, push et déploiement autorisés.'),('H3 et validation pédagogique : EN ATTENTE.','H3 du support : VALIDÉ par le pilote le 7 décembre 2026. La décision pédagogique sur chaque travail candidat reste à renseigner séparément.')],
 'production-refonte-S22/suivi/LIVRAISON.md':[('PRÊT POUR EXAMEN H3 — À VALIDER PAR LE PILOTE.','VALIDÉ PAR LE PILOTE À H3 le 7 décembre 2026 — publication autorisée.'),('H3 : EN ATTENTE. Commit, push et déploiement V2 : NON RÉALISÉS à ce jalon. Le site public conserve la V1 actuelle tant que la publication V2 n’a pas eu lieu. Le workflow Pages existant publiera la V2, /v1/ et comparaison.html depuis le même dist après envoi sur main.','H3 est validé explicitement le 7 décembre 2026. Le pilote autorise le commit, le push et le déploiement de cette version. Le workflow Pages publie la V2, /v1/ et comparaison.html depuis le même dist après envoi sur main. Son résultat réel reste consultable dans les Actions du dépôt ; la vérification distante intervient après ce commit.')],
}
for name,pairs in replacements.items():
 p=root/name;s=p.read_text(encoding='utf-8-sig')
 for before,after in pairs:
  assert before in s,(name,before)
  s=s.replace(before,after)
 p.write_text(s,encoding='utf-8')
p=root/'production-refonte-S22/suivi/JOURNAL-DECISIONS.md';s=p.read_text(encoding='utf-8-sig');s=s.replace('| H3 | mini-site V2 intégré, archive V1, comparaison, README et recette | EN ATTENTE | accepter ou demander correction ; publication après décision |','| H3 | mini-site V2 intégré, archive V1, comparaison, README et recette | VALIDÉ par le pilote le 7 décembre 2026 | commit, push et déploiement explicitement autorisés |');s+='''
## Décision H3 et autorisation de publication — 7 décembre 2026

Message humain reçu : « Bravo l econtrôle visuel montre less deux version et la comparaison , je valide H3 et j’autorise le commit , le push et le déploiement de cette version ».

Décision appliquée : H3 VALIDÉ pour le support V2, publication autorisée ; V2 à la racine, V1 sous /v1/, comparaison conservée. Les mentions d’attente H1/H2/H3 dans les passages précédents décrivent les états historiques de la mission.

La modification concurrente de 02-PROMPT-MAITRE-PRODUCTION.md reste hors du commit de livraison. L’index entier est relu avant commit. Le résultat distant est contrôlé après le push ; aucune réussite de déploiement n’est présumée.
''';p.write_text(s,encoding='utf-8')
for source,dest in [('README.md','README-V2.md'),('NOTE-V2.md','NOTE-V2.md')]:shutil.copyfile(root/source,root/'mini-site/public/ressources'/dest)
print('H3 consigné ; ressources synchronisées')
