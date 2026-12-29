"""Mapa de toda la ciudad, edificio a edificio, según lo trabajado que está.
Desde la raíz: python3 scripts/fidelidad/ciudad.py <sectores.json> <estado.json> [salida.png] [--publicado=carpeta]
Las 167 casillas salen de sectores.json; el estado de cada edificio, de
scripts/fidelidad/estado.mjs; los rótulos, de docs/fidelidad/ciudad.json."""
import sys,json,math,time
from PIL import Image,ImageDraw,ImageFont
from collections import Counter
web=[a[12:] for a in sys.argv if a.startswith('--publicado=')];sys.argv=[a for a in sys.argv if not a.startswith('--')]
sect={s['id'] for s in json.load(open(sys.argv[1]))['sectores']}
est={k:set(v) for k,v in json.load(open(sys.argv[2])).items()}
out=sys.argv[3] if len(sys.argv)>3 else 'docs/fidelidad/ciudad.png'
m=json.load(open('data/benicassim.json'));L=json.load(open('docs/fidelidad/ciudad.json'))
# Edificios con dibujo propio que no pasa por las fichas de caras.
for k,v in L['propios'].items():est[k]|=set(v)
# Los que ya llevaba la ficha de la versión publicada están en la web.
if web:
    for k,v in json.load(open(web[0]+'/docs/fidelidad/ciudad.json'))['propios'].items():est['ligeroPublicado' if k=='ligero' else 'publicado']|=set(v)
COLOR={'publicado':('#ffc233','Completo, publicado'),'acabado':('#ff7a3d','Completo, unido'),
 'ramas':('#c77dff','Completo, en marcha'),
 'ligeroPublicado':('#5b9dff','Ligero, publicado'),'ligero':('#a9cbff','Ligero, unido'),'oculto':('#56605f','No se ve desde la calle'),'revisada':('#2fb8a6','Medido, dibujo antiguo'),'falta':('#8d8f98','Sin repasar')}
# Rótulos de lo que se está mejorando, aunque sus edificios ya estén publicados.
MEJORA={'unido':('#ff7a3d','Mejoras unidas, sin publicar'),'marcha':('#c77dff','Mejoras en marcha')}
area=lambda p:abs(sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(p,p[1:]+p[:1])))/2
B=[];suma=Counter();num=Counter()
# Contornos del catastro que son suelo: pistas, patios y solares. No cuentan.
suelo=set(L.get('suelo',()))
# Cuerpos interiores que no se ven desde ninguna calle: se quedan como están.
ocultos=set(L.get('ocultos',()))
for n,b in enumerate(m['buildings']):
    if n in suelo:continue
    p=b['p'];x=sum(q[0] for q in p)/len(p);z=sum(q[1] for q in p)/len(p)
    if n in est['publicado']:e='publicado'
    elif n in est['acabado']:e='acabado'
    elif n in est['ramas']:e='ramas'
    elif n in est.get('ligeroPublicado',()):e='ligeroPublicado'
    elif n in est.get('ligero',()):e='ligero'
    elif n in ocultos:e='oculto'
    elif n in est['medido'] or f'{math.floor(x/180)},{math.floor(z/180)}' in sect:e='revisada'
    else:e='falta'
    s=area(p);suma[e]+=s;num[e]+=1;B.append((p,e,x,z))
T=sum(suma.values());pc=lambda e:100*suma[e]/T
S=2;W,H=1500*S,1330*S;g=math.radians(49);c,s_=math.cos(g),math.sin(g)
en=lambda x,z:(x*c-z*s_,-x*s_-z*c)
E=[en(x,z) for _,e,x,z in B if e!='falta']
e0,e1=min(p[0] for p in E)-150,max(p[0] for p in E)+450
n0,n1=min(p[1] for p in E)-200,max(p[1] for p in E)+200
M=(30*S,150*S,W-30*S,H-110*S);k=min((M[2]-M[0])/(e1-e0),(M[3]-M[1])/(n1-n0))
ox=(M[0]+M[2])/2-k*(e0+e1)/2;oy=(M[1]+M[3])/2+k*(n0+n1)/2
P=lambda x,z:(ox+k*en(x,z)[0],oy-k*en(x,z)[1])
def F(t,n=False):
    return ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial'+(' Bold' if n else '')+'.ttf',t*S)
im=Image.new('RGB',(W,H),'#161617');ca=Image.new('RGB',(W,H),'#222326');d=ImageDraw.Draw(ca)
sh=m['shore'];d.polygon([P(*p) for p in sh]+[P(p[0]+9000,p[1]) for p in reversed(sh)],fill='#14283a')
for r in m['roads']:
    if r.get('walk'):continue
    gorda=r['kind'] in('trunk','primary','motorway')
    d.line([P(*p) for p in r['p']],fill='#55565c' if gorda or r['kind']=='secondary' else '#393a3f',width=S*2 if gorda else S)
for orden in('falta','oculto','revisada','ligero','ligeroPublicado','ramas','acabado','publicado'):
    for p,e,*_ in B:
        if e==orden:d.polygon([P(*q) for q in p],fill=COLOR[e][0])
usados=[]
def rot(t,sub,x,z,dx,dy,col):
    px,py=P(x,z);f,h=F(15,True),F(13);w=max(d.textlength(t,font=f),d.textlength(sub,font=h))+20*S;hh=44*S
    bx=min(max(px+dx*S,M[0]+8*S),M[2]-w-8*S);by=min(max(py+dy*S,M[1]+8*S),M[3]-hh-8*S)
    for _ in range(60):
        if not any(bx<u[2] and bx+w>u[0] and by<u[3] and by+hh>u[1] for u in usados):break
        by+=8*S if dy>=0 else -8*S
    usados.append((bx,by,bx+w,by+hh))
    d.line([px,py,min(max(px,bx),bx+w),min(max(py,by),by+hh)],fill='#ffffff',width=S)
    d.ellipse([px-4*S,py-4*S,px+4*S,py+4*S],fill='#fff')
    d.rounded_rectangle((bx,by,bx+w,by+hh),6*S,fill='#111112',outline=col,width=S*3//2)
    d.text((bx+10*S,by+5*S),t,font=f,fill='#fff');d.text((bx+10*S,by+24*S),sub,font=h,fill='#c4c5ca')
for t,sub,x,z,dx,dy,q in L['rotulos']:rot(t,sub,x,z,dx,dy,{**COLOR,**MEJORA}[q][0])
sx,sy=M[0]+30*S,M[3]-24*S
d.line([sx,sy-6*S,sx,sy,sx+k*1000,sy,sx+k*1000,sy-6*S],fill='#fff',width=S*2)
d.text((sx+k*500,sy-10*S),'1 km',font=F(14),anchor='mb',fill='#fff')
mk=Image.new('L',(W,H),0);ImageDraw.Draw(mk).rounded_rectangle(M,20*S,fill=255);im.paste(ca,(0,0),mk);d=ImageDraw.Draw(im)
d.text((30*S,26*S),'Brisa · Cómo está Benicàssim',font=F(30,True),fill='#f5f5f5')
x=30*S
for e in COLOR:
    if not num[e]:continue
    v=pc(e);t=f'{v:.1f} %'.replace('.',',') if v<10 else f'{v:.0f} %'
    d.rounded_rectangle((x,82*S,x+22*S,104*S),5*S,fill=COLOR[e][0])
    d.text((x+32*S,80*S),t,font=F(20,True),fill='#fff');w=d.textlength(t,font=F(20,True))
    d.text((x+32*S,106*S),COLOR[e][1],font=F(15),fill='#c4c5ca')
    x+=32*S+max(w,d.textlength(COLOR[e][1],font=F(15)))+44*S
x=W-30*S-sum(74*S+d.textlength(v[1],font=F(15)) for q,v in MEJORA.items() if any(r[6]==q for r in L['rotulos']))+30*S
for q,(color,texto) in MEJORA.items():
    if not any(r[6]==q for r in L['rotulos']):continue
    d.rounded_rectangle((x,30*S,x+34*S,52*S),5*S,fill='#111112',outline=color,width=S*2)
    d.text((x+44*S,32*S),texto,font=F(15),fill='#c4c5ca');x+=44*S+d.textlength(texto,font=F(15))+30*S
MES='enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split();h=time.localtime()
fecha=f'{h.tm_mday} de {MES[h.tm_mon-1]} de {h.tm_year}, {h.tm_hour}:{h.tm_min:02}'
d.text((30*S,H-94*S),fecha+' · Porcentajes sobre la superficie construida del municipio. Todas las zonas se pueden recorrer ya en el juego.',font=F(15),fill='#b9b9be')
d.text((30*S,H-68*S),L['nota'],font=F(15),fill='#b9b9be')
im.resize((W*3//4,H*3//4),Image.LANCZOS).save(out,optimize=True)
print({e:(num[e],round(pc(e),1)) for e in COLOR})
