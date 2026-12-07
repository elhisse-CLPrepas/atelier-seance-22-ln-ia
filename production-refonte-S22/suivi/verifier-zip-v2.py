from pathlib import Path
import zipfile,json,hashlib,subprocess
root=Path.cwd();proof=root/'production-refonte-S22/suivi/preuves-v2';expected=['06-workflows/dossier-atelier-vscode-codex.md','06-workflows/prompt-et-reponse-S22.md','06-workflows/journal-decisions.md','06-workflows/rapport-apres-action-S22.md','07-portfolio/preuve-22-atelier-numerique.md','carnet-S22.json','LIRE-MON-DOSSIER.md'];results=[]
for file in ['dossier-V2-essai-technique.zip','portable.zip']:
 with zipfile.ZipFile(proof/file) as z:
  assert z.testzip() is None
  assert z.namelist()==expected,z.namelist()
  data=json.loads(z.read('carnet-S22.json'))
  for entry in expected:
   if entry.endswith('.md'): assert z.read(entry).decode('utf-8').startswith('# ')
  if file.startswith('dossier'):
   text=z.read(expected[1]).decode('utf-8')
   for key in ['prompt','reponseV1','correction','reponseV2']:assert data['carnet']['champs'][key] in text
   assert data['carnet']['champs']['suite'] in z.read(expected[0]).decode('utf-8')
   assert data['carnet']['champs']['relecture'] in z.read(expected[2]).decode('utf-8')
  results.append({'controle':'Ouverture indépendante du ZIP '+file,'statut':'RÉUSSI','observé':'CRC valides, 7 entrées exactes, Markdown UTF-8 lisibles ; aucune entrée projet/capture'})
# Comparer les invariants pédagogiques au commit source, octet par octet.
for item in ['mini-site/src/carnet.js','mini-site/src/diapositives.json','01-presentation/Atelier-S22-LN-IA.pptx','01-presentation/Atelier-S22-LN-IA.pdf','02-formateur/Conducteur-S22.docx','02-formateur/Conducteur-S22.pdf','03-candidat/Fiche-candidat-S22.docx','03-candidat/Fiche-candidat-S22.pdf']:
 original=subprocess.check_output(['git','-c','safe.directory='+str(root).replace('\\','/'),'show','78d084f:'+item])
 assert hashlib.sha256(original).digest()==hashlib.sha256((root/item).read_bytes()).digest(),item
results.append({'controle':'Schéma carnet, 24 vues et supports PPTX/PDF/Word originaux','statut':'RÉUSSI','observé':'Empreintes identiques au commit 78d084f ; aucune modification du texte pédagogique des supports'})
(proof/'resultats-independants.json').write_text(json.dumps(results,ensure_ascii=False,indent=2),encoding='utf-8');print(json.dumps(results,ensure_ascii=False,indent=2))
