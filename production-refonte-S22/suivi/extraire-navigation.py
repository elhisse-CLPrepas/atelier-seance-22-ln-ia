from pathlib import Path
p=Path('mini-site/src/pages.js');s=p.read_text(encoding='utf-8');start=s.index('export const rubriques=');end=s.index('\n',start);nav=s[start:end];Path('mini-site/src/navigation.js').write_text(nav+'\n',encoding='utf-8');s=s[:start]+"import {rubriques} from './navigation.js';\nexport {rubriques};"+s[end:];p.write_text(s,encoding='utf-8')
