from pathlib import Path
p=Path('mini-site/src/main.js');s=p.read_text(encoding='utf-8');s=s.replace('fill();route();',"app.querySelector('.skip-link').addEventListener('click',e=>{e.preventDefault();$('contenu').focus();$('contenu').scrollIntoView();});\nfill();route();");p.write_text(s,encoding='utf-8')
p=Path('production-refonte-S22/suivi/recette-visuelle-v2.cjs');s=p.read_text(encoding='utf-8-sig').replace('process.exitCode=1','process.exit(1)');p.write_text(s,encoding='utf-8')
