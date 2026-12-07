from pathlib import Path
import hashlib,json
root=Path.cwd();paths=[]
for folder in ['01-presentation','02-formateur','03-candidat','04-prompts','05-demonstration','06-references','mini-site']:
 for p in (root/folder).rglob('*'):
  if p.is_file() and 'node_modules' not in p.parts:paths.append(p)
paths += [root/name for name in ['README.md','NOTE-V2.md','COMMENCER-ICI.html','AGENTS.md','.gitattributes','.github/workflows/pages.yml']]
entries=[]
for p in sorted(set(paths)):
 data=p.read_bytes();entries.append({'chemin':p.relative_to(root).as_posix(),'octets':len(data),'sha256':hashlib.sha256(data).hexdigest()})
out={'pack':'Atelier S22 LN-IA — mini-site V2 et archive V1','version':'2.0.0','date':'2026-12-07','statut':'VALIDÉ PAR LE PILOTE À H3 — PUBLICATION AUTORISÉE','referenceV1':'78d084f2bfe9ae8db75cb6e7a0e81eb0050db9b7','algorithme':'SHA-256 des octets du livrable local','perimetre':'Sources et livrables pédagogiques, mini-site hors node_modules, entrées et workflow ; preuves de recette et pilotage dans production-refonte-S22/suivi, hors de ce manifeste.','fichiers':entries}
(root/'MANIFESTE-S22-V2.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print(len(entries),'fichiers vérifiés dans le manifeste V2')
