from pathlib import Path
import shutil
p=Path('README.md');s=p.read_text(encoding='utf-8');s+='\nLe manifeste `MANIFESTE-S22-V2.json` décrit les empreintes du livrable V2 local. `MANIFESTE-S22.json` et `RAPPORT-VERIFICATION-S22.md` restent les documents historiques de la V1.\n';p.write_text(s,encoding='utf-8');shutil.copyfile(p,Path('mini-site/public/ressources/README-V2.md'))
