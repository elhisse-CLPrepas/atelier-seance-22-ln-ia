from pathlib import Path
import subprocess, tarfile, io, hashlib, json
root=Path.cwd(); dest=root/'mini-site/public/v1'; commit='78d084f2bfe9ae8db75cb6e7a0e81eb0050db9b7'
if dest.exists(): raise SystemExit('Archive V1 déjà présente : ne pas écraser')
archive=subprocess.check_output(['git','-c','safe.directory='+str(root).replace('\\','/'),'archive',commit,'mini-site/dist'])
manifest={}
with tarfile.open(fileobj=io.BytesIO(archive)) as tar:
 for m in tar.getmembers():
  if not m.isfile():continue
  rel=Path(m.name).relative_to('mini-site/dist');data=tar.extractfile(m).read();target=dest/rel;target.parent.mkdir(parents=True,exist_ok=True);target.write_bytes(data);manifest[str(rel).replace('\\','/')]=hashlib.sha256(data).hexdigest()
for name,target in [('index.html','../index.html'),('ouvrir-sans-installation.html','../ouvrir-sans-installation.html')]:
 p=dest/name;s=p.read_text(encoding='utf-8');s=s.replace('<body>',f'''<body><div class="archive-banner" role="region" aria-label="Version conservée"><strong>V1 — Version initiale · 7 rubriques</strong><a href="{target}">Voir la V2 — 11 rubriques →</a></div>''',1);s=s.replace('</head>','''<style>.archive-banner{position:relative;z-index:20;background:#fff2d7;color:#14243c;display:flex;flex-wrap:wrap;gap:8px 24px;padding:12px 20px;border-bottom:2px solid #efc879;font:14px/1.5 "Segoe UI",sans-serif}.archive-banner a{color:#14243c}.sidebar{top:48px}@media(max-width:800px){.sidebar{top:auto}}</style></head>''',1);s=s.replace('<title>','<title>V1 — Version initiale · ',1);p.write_text(s,encoding='utf-8')
(dest/'ARCHIVE.json').write_text(json.dumps({'version':'V1 — Version initiale','sourceCommit':commit,'sourceHashes':manifest,'adaptations':['Bandeau de version et lien vers V2 dans les deux entrées HTML','Titre des entrées HTML préfixé V1'],'carnet':'Même schéma V1 et même clé que V2 ; stockage navigateur partagé sur une même origine.'},ensure_ascii=False,indent=2),encoding='utf-8')
print('V1 figée :',len(manifest),'fichiers depuis',commit)
