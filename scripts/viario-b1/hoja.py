# Hoja de contacto de las vistas de B1: python3 scripts/viario-b1/hoja.py antes alta salida.jpg [desde hasta]
import sys,csv
from PIL import Image,ImageDraw
d,q,out=sys.argv[1:4]
rows=list(csv.DictReader(open('docs/fidelidad/viario-b1/camaras.csv')))
a,b=(int(sys.argv[4]),int(sys.argv[5])) if len(sys.argv)>5 else (0,len(rows))
rows=rows[a:b];W,H,cols=560,315,3
sheet=Image.new('RGB',(W*cols,H*((len(rows)+cols-1)//cols)))
for i,r in enumerate(rows):
    im=Image.open(f"docs/fidelidad/viario-b1/{d}/{q}-{r['nombre']}.webp").convert('RGB').resize((W,H))
    ImageDraw.Draw(im).text((6,4),f"{r['nombre']} {r['clave']}",fill=(255,255,0))
    sheet.paste(im,(i%cols*W,i//cols*H))
sheet.save(out,quality=85)
