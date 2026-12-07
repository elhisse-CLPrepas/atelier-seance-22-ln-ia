from pathlib import Path
p=Path('production-refonte-S22/suivi/recette-v2.cjs');s=p.read_text(encoding='utf-8-sig').replace("assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),prompts[i].texte);","assert.equal((await page.evaluate(()=>navigator.clipboard.readText())).replace(/\\r\\n/g,'\\n'),prompts[i].texte.replace(/\\r\\n/g,'\\n'));")
s=s.replace("download(page,'[data-export=json]'","download(page,'[data-section=portfolio] [data-export=json]'").replace("download(page,'[data-export=zip]'","download(page,'[data-section=portfolio] [data-export=zip]'")
p.write_text(s,encoding='utf-8')
