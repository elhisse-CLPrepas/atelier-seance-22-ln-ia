from pathlib import Path
from PIL import Image,ImageOps,ImageDraw
proof=Path('production-refonte-S22/suivi/preuves-v2');files=sorted((proof/'vues').glob('vue-*.png'))
for page in range(4):
 sheet=Image.new('RGB',(1440,1500),'#e9e8e2');draw=ImageDraw.Draw(sheet)
 for j,p in enumerate(files[page*6:(page+1)*6]):
  x=(j%2)*720;y=(j//2)*500
  draw.text((x+15,y+7),p.stem,fill='#14243c')
  im=Image.open(p).convert('RGB');im.thumbnail((690,455));sheet.paste(im,(x+15,y+30))
 sheet.save(proof/f'planche-vues-{page+1}.png')
print(len(files),'vues en quatre planches')
