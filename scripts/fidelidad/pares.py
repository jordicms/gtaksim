# Comparativas antes | después de un lote: python3 scripts/fidelidad/pares.py <lote>
# Una imagen por cámara con Alta arriba y Eco abajo, misma posición, rumbo, altura y hora.
import csv,os,sys
from PIL import Image,ImageDraw
base='docs/fidelidad/viario-'+sys.argv[1]
os.makedirs(base+'/comparativas',exist_ok=True)
W,H=864,486
for r in csv.DictReader(open(base+'/camaras.csv')):
    sheet=Image.new('RGB',(W*2+6,H*2+6),(20,20,20))
    for j,q in enumerate(('alta','eco')):
        for i,d in enumerate(('antes','despues')):
            im=Image.open(f"{base}/{d}/{q}-{r['nombre']}.webp").convert('RGB')
            w=W;h=round(im.height*W/im.width)
            im=im.resize((w,h))
            if h>H:im=im.crop((0,(h-H)//2,w,(h-H)//2+H))
            ImageDraw.Draw(im).text((8,6),f"{r['nombre']} · {r.get('clave','')} · {q} · {'antes' if i==0 else 'después'}",fill=(255,255,0))
            sheet.paste(im,(i*(W+6),j*(H+6)+(H-im.height)//2))
    sheet.save(f"{base}/comparativas/{r['nombre']}.jpg",quality=82)
