# Mapa del alcance de la fase de fidelidad por casillas de 180 m.
# Desde la raíz: python3 scripts/fidelidad/alcance.py <sectores.json> [salida.png]
# Las revisiones C5 en adelante se registran en docs/fidelidad/viario/avance.json.
# El color es el viario. La casa es la arquitectura, que avanza aparte y se
# registra en docs/fidelidad/parcelas/avance.json. Un estudio no suma casillas.
import sys,json,math
from PIL import Image,ImageDraw,ImageFont
sect=json.load(open(sys.argv[1]))['sectores']
out=sys.argv[2] if len(sys.argv)>2 else 'docs/fidelidad/alcance.png'
m=json.load(open('data/benicassim.json'))
B1={'-9,-2','-9,-1','-9,0','-9,1','-8,-2','-8,-1','-8,0','-8,1'}
B2={'-7,-2','-7,-1','-7,0','-7,1','-6,0','-6,1'}
B2P={'-7,-2','-7,-1'}  # con sección propia medida; el resto, revisión parcial
B3={'-5,-2','-4,-2','-3,-2','-2,-2'}
B5={'-1,-2','0,-2','0,-1','-1,1','0,1'}
B5P={'-1,-2'}  # con sección propia; -1,1 ya resuelta; el resto, sin viario rodado
B4={'-5,0','-5,1','-4,0','-4,1','-3,0','-3,1','-2,0','-2,1'}
# C1 a C4. Parciales: quedan vías rodadas sin sección. Sin viario: el mapa
# no tiene vías rodadas en la casilla.
C1={'-5,-3','-4,-3','-3,-3','-2,-3','-1,-3','0,-3',
    '-5,-4','-4,-4','-3,-4','-2,-4','-1,-4','0,-4','-6,-3','-6,-4',
    '-5,-5','-4,-5','-3,-5','-2,-5','-1,-5','0,-5'}
C1P={'-5,-3','-5,-4','-6,-3','-5,-5','-4,-5','-1,-5'}
C1N={'0,-3','0,-4','0,-5'}
# Las celdas de costa sin carretera siguen contando para el inventario.
# Impedir altas fuera de la selección, repeticiones e islas de trabajo.
lotes=json.load(open('docs/fidelidad/viario/avance.json'))
seleccion={s['id']:s['lote'] for s in sect}
previas=B1|B2|B3|B4|B5|C1|{i for i,j in seleccion.items() if j=='A'}
assert len(seleccion)==len(sect)==167 and len(previas)==60
registro={}
for nombre,datos in lotes.items():
    celdas=set(datos)
    assert 4<=len(celdas)<=8 and celdas.isdisjoint(previas|set(registro)),nombre
    falta=set(celdas)
    cola=[falta.pop()]
    while cola:
        x,z=map(int,cola.pop().split(','))
        for p,q in ((x+1,z),(x-1,z),(x,z+1),(x,z-1)):
            vecino=f'{p},{q}'
            if vecino in falta:falta.remove(vecino);cola.append(vecino)
    assert not falta,nombre
    for celda,estado in datos.items():
        assert seleccion[celda]==nombre[0] and estado in ('sección','parcial','sin calzada'),celda
        registro[celda]=nombre

fincas={}
for nombre,datos in json.load(open('docs/fidelidad/parcelas/avance.json')).items():
    for celda,estado in datos.items():
        assert celda in seleccion and celda not in fincas and estado in ('revisada','sin comparador'),celda
        fincas[celda]=estado
# Propuestos y medidos, sin cambios en el juego.
ESTUDIO={'D2':{'-6,4','-7,5','-6,5','-5,5','-4,5','-3,5','-2,5','-1,5'}}
estudio={c:n for n,celdas in ESTUDIO.items() for c in celdas if c not in registro}
assert set(estudio)<=set(seleccion)

def grupo(s):
    if s['id'] in registro:return {'sección':'nueva','parcial':'parcial','sin calzada':'costa'}[lotes[registro[s['id']]][s['id']]]
    if s['lote']=='A':return 'A'
    if s['id'] in B1:return 'B1'
    if s['id'] in B2:return 'B2' if s['id'] in B2P else 'B2p'
    if s['id'] in B3:return 'B3'
    if s['id'] in B5:return 'B5' if s['id'] in B5P else 'B5r' if s['id']=='-1,1' else 'B5n'
    if s['id'] in B4:return 'B4'
    if s['id'] in C1:return 'C1p' if s['id'] in C1P else 'C1n' if s['id'] in C1N else 'C1'
    return s['lote']
ESTADO={ # clave: (relleno, borde, texto de leyenda)
 'A':('#22b573','#7df0b8','Lote A · viario'),
 'B1':('#2f8fe6','#9cd0ff','B1 · viario, dos pasadas'),
 'B2':('#7b61ff','#c9bcff','B2 · viario con sección medida'),
 'B2p':('#5a4a9e','#a99be0','B2 · viario revisado, parcial'),
 'B3':('#e6622f','#ffb899','B3 · viario con sección medida'),
 'B5':('#d94f9a','#ffb3dc','B5 · viario con sección medida'),
 'B5r':('#9a4573','#e0a3c6','B5 · revisado, ya resuelto'),
 'B5n':('#5c3a4c','#b48aa0','B5 · sin viario rodado'),
 'B4':('#e0a82e','#ffe19a','B4 · viario con sección, parcial'),
 'C1':('#19b3a6','#9af0e6','C1–C4 · viario con sección'),
 'C1p':('#12766e','#6fcfc5','C1–C4 · parcial'),
 'C1n':('#274d49','#7fb5ae','C1–C4 · sin viario rodado'),
 'nueva':('#239dbd','#a0eaff','C5 en adelante · sección'),
 'parcial':('#656b9d','#c0c5ff','C5 en adelante · parcial'),
 'costa':('#385365','#a8cfdf','C5 en adelante · sin calzada'),
 'C':('#1f3d3a','#4fb8ab','Lote C · pendiente'),
 'D':('#3a2f1c','#c79a55','Lote D · pendiente'),
 'E':('#303033','#77777c','Lote E · pendiente')}
S=2;W,H=1440*S,1220*S
def casa(g,x,y,llena):
    # Icono de 14 × 14 con el origen arriba a la izquierda.
    q=[(x+a*S,y+b*S) for a,b in ((7,0),(14,6),(12,6),(12,14),(2,14),(2,6),(0,6))]
    g.polygon(q,fill='#ffffff' if llena else '#161617')
    g.line(q+[q[0],q[1]],fill='#161617' if llena else '#ffffff',width=S if llena else S*3//2)
b=math.radians(49);c,s_=math.cos(b),math.sin(b)
en=lambda x,z:(x*c-z*s_,-x*s_-z*c)
pts=[en(180*(s['x']+i),180*(s['z']+j)) for s in sect for i in (0,1) for j in (0,1)]
e0,e1=min(p[0] for p in pts)-520,max(p[0] for p in pts)+520
n0,n1=min(p[1] for p in pts)-330,max(p[1] for p in pts)+330
mapa=(40*S,150*S,W-40*S,H-248*S)
k=min((mapa[2]-mapa[0])/(e1-e0),(mapa[3]-mapa[1])/(n1-n0))
ox=(mapa[0]+mapa[2])/2-k*(e0+e1)/2;oy=(mapa[1]+mapa[3])/2+k*(n0+n1)/2
P=lambda x,z:(ox+k*en(x,z)[0],oy-k*en(x,z)[1])
def fuente(t,negra=False):
    for f in (('/System/Library/Fonts/Supplemental/Arial Bold.ttf' if negra else '/System/Library/Fonts/Supplemental/Arial.ttf'),'/Library/Fonts/Arial.ttf','DejaVuSans.ttf'):
        try:return ImageFont.truetype(f,t*S)
        except OSError:pass
    return ImageFont.load_default()
im=Image.new('RGB',(W,H),'#161617');d=ImageDraw.Draw(im,'RGBA')
d.rounded_rectangle(mapa,24*S,fill='#232325')
capa=Image.new('RGBA',(W,H),(0,0,0,0));g=ImageDraw.Draw(capa)
# Mar: la costa prolongada hacia X creciente.
sh=m['shore'];g.polygon([P(*p) for p in sh]+[P(p[0]+9000,p[1]) for p in reversed(sh)],fill='#14283a')
for r in m['roads']:
    w=3 if r['kind'] in ('trunk','primary','motorway','secondary') else 2 if not r.get('walk') else 1
    g.line([P(*p) for p in r['p']],fill='#4a4a4e' if w>1 else '#343437',width=w*S//2 or 1)
for t in m['tracks']:g.line([P(*p) for p in t[1]],fill='#5a5a60',width=S)
HECHAS=('A','B1','B2','B2p','B3','B5','B5r','B5n','B4','C1','C1p','C1n','nueva','parcial','costa')
cuenta={}
for s in sect:
    q=grupo(s);cuenta[q]=cuenta.get(q,0)+1
    f,bd,_=ESTADO[q];x,z=180*s['x'],180*s['z'];i=7
    poly=[P(x+i,z+i),P(x+180-i,z+i),P(x+180-i,z+180-i),P(x+i,z+180-i)]
    hecho=q in HECHAS
    g.polygon(poly,fill=f+('e6' if hecho else '99'),outline=bd if hecho else bd+'aa')
    if hecho:g.line(poly+[poly[0]],fill=bd,width=S)
    if s['id'] in registro:
        px,py=P(x+90,z+90)
        g.text((px,py),registro[s['id']],font=fuente(10,True),anchor='mm',fill='#ffffff')
    elif s['id'] in estudio:
        g.text(P(x+90,z+90),estudio[s['id']],font=fuente(10,True),anchor='mm',fill=bd)
    if s['id'] in fincas:
        px,py=P(x+90,z+90);casa(g,px-7*S,py+4*S,fincas[s['id']]=='revisada')
# Límites de los lotes hechos, en blanco, para leer el empalme.
mask=Image.new('L',(W,H),0);ImageDraw.Draw(mask).rounded_rectangle(mapa,24*S,fill=255)
im.paste(capa,(0,0),Image.composite(capa.split()[3],Image.new('L',(W,H),0),mask))
d=ImageDraw.Draw(im,'RGBA')
# Rótulos de lugares.
usados=[]
def rotulo(txt,x,z,dx=14,dy=-10):
    px,py=P(x,z);f=fuente(15,True);tw=d.textlength(txt,font=f);bx=(px+dx*S,py+dy*S-12*S,px+dx*S+tw+16*S,py+dy*S+14*S)
    if bx[0]<mapa[0] or bx[2]>mapa[2] or bx[1]<mapa[1] or bx[3]>mapa[3]:return
    if any(not(bx[2]<u[0] or bx[0]>u[2] or bx[3]<u[1] or bx[1]>u[3]) for u in usados):return
    usados.append(bx);d.line([px,py,bx[0],(bx[1]+bx[3])/2],fill='#ffffffaa',width=S)
    d.ellipse([px-3*S,py-3*S,px+3*S,py+3*S],fill='#ffffff')
    d.rounded_rectangle(bx,6*S,fill='#111112ee');d.text((bx[0]+8*S,bx[1]+4*S),txt,font=f,fill='#f2f2f2')
for txt,x,z,dx,dy in (('Torre de Sant Vicent',0,8,40,30),('Estació',-1500,-60,-150,-95),('Casco · Sant Tomàs',-990,-300,90,-120),
   ('Ausiàs March',-1190,60,-240,40),('Plaça de les Corts Valencianes',-955,348,-530,70)):
    rotulo(txt,x,z,dx,dy)
# Norte y escala.
nx,ny=mapa[2]-46*S,mapa[1]+34*S
d.text((nx-6*S,ny-18*S),'N',font=fuente(15,True),fill='#fff');d.polygon([(nx,ny+4*S),(nx-9*S,ny+30*S),(nx,ny+23*S),(nx+9*S,ny+30*S)],fill='#fff')
sx,sy=mapa[0]+30*S,mapa[3]-40*S
d.rounded_rectangle([sx-14*S,sy-40*S,sx+k*500+14*S,sy+16*S],8*S,fill='#111112ee')
d.text((sx+k*250-22*S,sy-34*S),'500 m',font=fuente(15),fill='#f2f2f2');d.line([sx,sy-6*S,sx,sy,sx+k*500,sy,sx+k*500,sy-6*S],fill='#fff',width=S*3//2)
# Cabecera.
hechas=sum(cuenta.get(q,0) for q in HECHAS)
d.text((40*S,34*S),'Brisa · Fidelidad de las 167 casillas',font=fuente(30,True),fill='#f5f5f5')
d.text((40*S,78*S),f'Viario: {hechas} de {len(sect)} casillas revisadas · Arquitectura: {len(fincas)} de {len(sect)} · El código identifica el sublote de la ficha',font=fuente(18),fill='#b9b9be')
# Leyenda.
x,y=40*S,H-239*S
for q in ESTADO:
    f,bd,t=ESTADO[q];n=cuenta.get(q,0)
    if not n:continue
    if x+d.textlength(t,font=fuente(18))+72*S>W-38*S:x=40*S;y+=29*S
    d.rounded_rectangle([x,y,x+20*S,y+20*S],4*S,fill=f,outline=bd,width=S)
    d.text((x+30*S,y-1*S),str(n),font=fuente(18,True),fill='#f2f2f2');tx=x+30*S+d.textlength(str(n)+' ',font=fuente(18,True))
    d.text((tx,y-1*S),t,font=fuente(18),fill='#d6d6da');x=tx+d.textlength(t,font=fuente(18))+34*S

x=40*S;y+=29*S
def entrada(marca,ancho,t):
    global x
    marca(x)
    d.text((x+ancho,y-1*S),t,font=fuente(18),fill='#d6d6da')
    x+=ancho+d.textlength(t,font=fuente(18))+34*S
for estado,t in (('revisada','arquitectura revisada'),('sin comparador','arquitectura jugable, falta el comparador')):
    n=sum(v==estado for v in fincas.values())
    if n:entrada(lambda x:casa(d,x+3*S,y+3*S,estado=='revisada'),30*S,f'{n} · {t}')
for n in sorted(set(estudio.values())):
    entrada(lambda x:d.text((x,y-1*S),n,font=fuente(18,True),fill=ESTADO['D'][1]),32*S,'estudio de viario, sin aplicar')

# Evolución.
y=H-70*S;x=40*S
d.text((x,y),'Evolución',font=fuente(16,True),fill='#f2f2f2');x+=110*S
pasos=(('A','A · 9','17 dic'),('B1','B · 31','17–18 dic'),('C1','C1–C4 · 20','18–19 dic'))+tuple(
    ('nueva' if any(k.startswith(q) for k in lotes) else q,
     f'{q} · {total-cuenta.get(q,0)}/{total}', 'revisadas') for q,total in (('C',50),('D',50),('E',27)))
for i,(q,t,cuando) in enumerate(pasos):
    f,bd,_=ESTADO[q];tw=d.textlength(t,font=fuente(16,True))
    d.rounded_rectangle([x,y-8*S,x+tw+28*S,y+28*S],18*S,fill=f,outline=bd,width=S)
    d.text((x+14*S,y),t,font=fuente(16,True),fill='#fff')
    d.text((x+6*S,y+34*S),cuando,font=fuente(13),fill='#9a9aa0');x+=tw+28*S
    if i<len(pasos)-1:d.line([x+8*S,y+10*S,x+34*S,y+10*S],fill='#77777c',width=S);d.polygon([(x+34*S,y+4*S),(x+44*S,y+10*S),(x+34*S,y+16*S)],fill='#77777c');x+=54*S
im.save(out)
print(out,im.size,cuenta)
