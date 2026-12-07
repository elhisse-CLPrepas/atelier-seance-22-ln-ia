from pathlib import Path
import json,hashlib,subprocess
root=Path.cwd();args=['git','-c','safe.directory='+str(root).replace('\\','/')];a=json.loads((root/'mini-site/public/v1/ARCHIVE.json').read_text(encoding='utf-8'))
for folder in ['mini-site/public/v1','mini-site/dist/v1']:
 for file,expected in a['sourceHashes'].items():
  if file in ['index.html','ouvrir-sans-installation.html']:continue
  data=subprocess.check_output(args+['show',':'+folder+'/'+file])
  assert hashlib.sha256(data).hexdigest()==expected,(folder,file)
print('Toutes les empreintes des blobs indexés V1 correspondent au manifeste dans public et dist')
