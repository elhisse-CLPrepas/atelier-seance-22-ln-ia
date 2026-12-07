from pathlib import Path
import json,subprocess,hashlib,shutil
root=Path.cwd();suivi=root/'production-refonte-S22/suivi';proof=suivi/'preuves-v2'
browser=json.loads((proof/'resultats-navigateur.json').read_text(encoding='utf-8'));extra=json.loads((proof/'resultats-complementaires.json').read_text(encoding='utf-8'));ind=json.loads((proof/'resultats-independants.json').read_text(encoding='utf-8'))
assert all(r['status']=='RÉUSSI' for r in browser['results']);assert all(r['statut']=='RÉUSSI' for r in extra['results']+ind)
old=suivi/'RAPPORT-RECETTE.md'
if not (suivi/'RAPPORT-RECETTE-H2.md').exists():shutil.copyfile(old,suivi/'RAPPORT-RECETTE-H2.md')
report=f'''# Rapport de recette — Mini-site S22 V2 — H3

Date : 7 décembre 2026. Statut technique : PRÊT POUR EXAMEN H3. Décision du pilote : EN ATTENTE.

## Environnement et périmètre

{browser['environment']}. Bureau : {browser['viewportDesktop']}. Mobile simulé : {browser['viewportMobile']}. Serveur HTTP local et ouverture directe file testés. Données exclusivement synthétiques de recette, identifiées comme telles ; aucun résultat candidat réel ou inventé présenté comme tel.

Build puis check exécutés depuis le projet mini-site : RÉUSSI. Le check vérifie les contrats historiques et V2 : onze rubriques, cartes, cinq chemins, ressources synchronisées, empreintes V1 et copie dans dist.

## Interactions navigateur

Preuve structurée : preuves-v2/resultats-navigateur.json. {len(browser['results'])} contrôles réussis.

| Contrôle | Attendu | Observé | Statut |
| --- | --- | --- | --- |
'''
for r in browser['results']:
 vals=[r['name'],r['expected'],r['observed'],r['status']]
 report+='| '+' | '.join(v.replace('|',' / ').replace('\n',' ') for v in vals)+' |\n'
report+='\n## Contrôles complémentaires et ouverture indépendante des exports\n\n| Contrôle | Observé | Statut |\n| --- | --- | --- |\n'
for r in extra['results']+ind:report+='| '+r['controle']+' | '+r['observé']+' | '+r['statut']+' |\n'
report+='''
## Revue visuelle

Les onze rubriques ont été capturées et relues : bureau-accueil, presentation, methode, demonstration, carnet, prompts, flashcards, quiz, validation, portfolio et ressources. Les 24 vues ont été relues sur quatre planches (planche-vues-1 à 4) et leurs titres, points et notes contrôlés par comparaison aux sources. Les captures individuelles sont dans preuves-v2/vues/. Captures mobile, projection, V1 conservée et comparaison également produites.

Rendu conforme à la maquette H2 : palette S21, bandeau, navigation claire, cartes, panneau des traces et formulaire. Le cas fictif reste identifiable ; aucune affiche S21 présentée comme S22. La grille qualitative source garde ses six critères.

## Défauts rencontrés et corrections

- Recette du presse-papiers : Windows restitue CRLF ; le script compare après normalisation des fins de ligne, sans altérer les prompts.
- Recette export : deux boutons JSON distincts existent dans les rubriques ; le sélecteur de test cible désormais le bouton de Portfolio. Les champs ne sont pas dupliqués.
- Lien d’évitement : le routeur interceptait #contenu. Correction : le lien focalise main sans modifier la rubrique ; test Tab/Entrée et focus visible RÉUSSI.
- Libellé du groupe 6 : devenu Journal et limites après déplacement des champs de relecture et de suite. Contrôle ciblé RÉUSSI.

## Conservation et synchronisation

Schéma carnet, diapositives.json et supports PPTX/PDF/Word originaux ont des empreintes identiques à 78d084f. Les textes des vues n’ont donc pas nécessité une nouvelle révision des documents pédagogiques. Le README, NOTE-V2, le guide et la grille ont été copiés dans public/ressources avant build ; leur égalité source/copie est testée. NOTE-V2 documente la correspondance des rubriques et la différence entre édition pédagogique initiale et interface V2.

La V1 est figée depuis 78d084f dans public/v1, puis copiée dans dist/v1. Seuls ses deux HTML reçoivent un bandeau d’identification et un lien retour. Les ressources et scripts d’origine sont contrôlés par empreinte. Les deux versions partagent le stockage de carnet sur une même origine ; la page de comparaison l’indique.

## Relecture déléguée et limites

L’agent contenus_v2 a fourni des propositions et une critique pédagogique de la répartition ; le coordinateur a retenu les dix cartes adaptées et la grille source complète à six critères. La critique rappelle de distinguer version du support, réponse V2 du carnet et état des saisies. Cette relecture est fondée sur le contexte transmis, sans exécution indépendante du navigateur par l’agent.

Recette visuelle et fonctionnelle exécutée par le coordinateur. L’ouverture indépendante des ZIP utilise Python zipfile, distinct de l’implémentation JavaScript d’export. L’outil navigateur intégré a échoué lors de H2 ; Edge/Playwright a été utilisé. Appareil mobile physique : NON TESTÉ (émulation 390 px réalisée). Déploiement public V2 et contrôle HTTP distant V2 : NON RÉALISÉS à ce jalon. H3 et validation pédagogique : EN ATTENTE.

Le rapport historique RAPPORT-VERIFICATION-S22.md et la recette H2 conservée dans RAPPORT-RECETTE-H2.md ne sont pas présentés comme des preuves de recette V2.
'''
old.write_text(report,encoding='utf-8')
p=suivi/'JOURNAL-DECISIONS.md';s=p.read_text(encoding='utf-8-sig');s=s.replace('| H2 | production-refonte-S22/maquette-H2/index.html et captures comparatives | EN ATTENTE de décision sur la maquette réalisée | intégrer après accord explicite |','| H2 | production-refonte-S22/maquette-H2/index.html et captures comparatives | VALIDÉ explicitement par le pilote le 7 décembre 2026 | intégration complète réalisée |').replace('| H3 | version intégrée, recette, écarts | NON PRÉSENTÉ | après H2 et recette |','| H3 | mini-site V2 intégré, archive V1, comparaison, README et recette | EN ATTENTE | accepter ou demander correction ; publication après décision |')
s+='''
## Après H2 — décision humaine reçue

Message : « JE VALIDE LA MAQUETTE H2, passer à l’intégration complète de la V2 » et souhait de conserver la version GitHub Pages pour illustrer les différences. Réponse explicite à la question de nommage : « Oui, V2 principale et V1 dans /v1/ ».

Décision appliquée : V2 — Atelier complet à la racine ; V1 — Version initiale sous /v1/ ; comparaison.html. Préparation locale réalisée. H2 n’est pas une validation H3. Aucun accord H3 ni commit/push/déploiement de la refonte consigné à ce stade.

Décisions techniques du coordinateur : conserver le schéma V1 et la clé existante, déplacer les champs sans doublon, reprendre exactement les six critères de la grille source, garder les 24 textes et notes d’origine, ajouter une note de correspondance documentaire. L’archive V1 conserve l’interface, pas les saisies du navigateur.

La modification concurrente de 02-PROMPT-MAITRE-PRODUCTION.md, observée avant intégration, est préservée et ne sera pas intégrée automatiquement à un futur commit sans relecture.
''';p.write_text(s,encoding='utf-8')
p=suivi/'PLAN-ET-MISSIONS.md';s=p.read_text(encoding='utf-8-sig');s+='''
## Exécution après H2

H2 validé explicitement. Coordinateur propriétaire de src/main.js, pages.js, navigation.js, complements.js, style.css, data.js, tools/check.mjs et de la documentation. Missions C/D techniques réalisées en série par le coordinateur. Agent contenus_v2 : mission A de proposition pédagogique puis critique de la répartition, sans écriture de code, sans délégation et sans validation humaine. Les propositions ont été confrontées à la grille source : conservation des six critères plutôt que création d’une grille différente.

Lots intégration, archive V1, comparaison, documentation et recette terminés pour examen H3. Attente de décision H3 ; aucun commit/push/déploiement de la refonte à ce stade.
''';p.write_text(s,encoding='utf-8')
# Inventaire consultable des changements, y compris fichiers non suivis, sans les indexer.
args=['git','-c','safe.directory='+str(root).replace('\\','/'),'ls-files','--modified','--others','--exclude-standard']
files=subprocess.check_output(args).decode('utf-8').splitlines()
(suivi/'FICHIERS-A-RELIRE.txt').write_text('\n'.join(files)+'\n',encoding='utf-8')
(suivi/'LIVRAISON.md').write_text(f'''# Livraison — Mini-site S22 V2 — H3

7 décembre 2026. Statut : PRÊT POUR EXAMEN H3 — À VALIDER PAR LE PILOTE.

## Ouvrir

- V2 locale : http://127.0.0.1:8022/mini-site/dist/
- V1 conservée : http://127.0.0.1:8022/mini-site/dist/v1/
- Comparaison : http://127.0.0.1:8022/mini-site/dist/comparaison.html
- Sans serveur : mini-site/dist/ouvrir-sans-installation.html ; mini-site/dist/v1/ouvrir-sans-installation.html ; mini-site/dist/comparaison.html.
- Entrée du pack : COMMENCER-ICI.html. Conserver les dossiers complets.

## Résultat

Onze rubriques complètes, style S21 validé à H2 ; 24 vues et notes conservées ; six prompts ; dix flashcards ; huit situations de quiz expliquées ; carnet S22 et JSON V1 compatibles ; Validation et Portfolio distincts ; cinq traces et exports conservés. Ancienne ancre atelier compatible.

V1 — Version initiale figée depuis 78d084f sous public/v1 et dist/v1, avec bandeau et lien retour. V2 — Atelier complet prévue à la racine. Page de comparaison et documentation des différences. La V1 figée ne fige pas les saisies ; les deux versions partagent le carnet sur une même origine.

## Fichiers et contrôles

Interface : mini-site/src/pages.js, navigation.js, complements.js, main.js, style.css et data.js. Versions et tests : package.json, package-lock.json, tools/check.mjs. Ressources : public/comparaison.html, public/v1 et ressources/README-V2.md, NOTE-V2.md, GUIDE-DEMO.md. Entrées/documentation : README.md, NOTE-V2.md, COMMENCER-ICI.html. Sorties dist reconstruites.

Détail des fichiers à relire : FICHIERS-A-RELIRE.txt (comprend aussi les préparations H1/H2 et le changement concurrent de prompt, à traiter séparément). Empreintes du livrable : MANIFESTE-S22-V2.json à la racine.

Build et check RÉUSSIS. {len(browser['results'])} contrôles navigateur réussis ; {len(extra['results'])} contrôles complémentaires ; deux ZIP ouverts indépendamment et invariants pédagogiques comparés par empreinte. Les onze rubriques et 24 vues ont été relues visuellement. Voir RAPPORT-RECETTE.md et preuves-v2/. Données de recette synthétiques, aucune preuve candidat certifiée.

## Limites et décisions restantes

Pas de défaut technique bloquant connu dans la recette exécutée. Mobile physique NON TESTÉ ; émulation 390 px réalisée. Les supports pédagogiques PPTX/PDF/Word originaux et leurs 24 textes sont conservés, avec correspondance de navigation dans NOTE-V2. Ils ne portent pas une validation automatique de l’interface V2.

H3 : EN ATTENTE. Commit, push et déploiement V2 : NON RÉALISÉS à ce jalon. Le site public conserve la V1 actuelle tant que la publication V2 n’a pas eu lieu. Le workflow Pages existant publiera la V2, /v1/ et comparaison.html depuis le même dist après envoi sur main.

## Retour et suite

Référence initiale : 78d084f2bfe9ae8db75cb6e7a0e81eb0050db9b7. Retour sélectif après examen des changements ; aucun reset global. L’archive public/v1 reste figée et vérifiée.

Après acceptation H3 et instruction de publication : relire l’index complet, conserver la modification concurrente du prompt hors du commit choisi, versionner les seuls fichiers autorisés, envoyer main, contrôler le workflow et les trois accès publics. Ne jamais déclarer une validation pédagogique absente.
''',encoding='utf-8')
print('H3 prêt :',len(browser['results']),'contrôles navigateur,',len(extra['results']),'complémentaires,',len(ind),'indépendants')
