"""Mapa de toda la ciudad, edificio a edificio, según lo trabajado que está.
Desde la raíz: python3 scripts/fidelidad/ciudad.py <sectores.json> [salida.png]
Las 167 casillas salen de sectores.json; las calles con acabado y los rótulos,
de docs/fidelidad/ciudad.json."""
import sys,json,math
from PIL import Image,ImageDraw,ImageFont
from collections import Counter
sect={s['id'] for s in json.load(open(sys.argv[1]))['sectores']}
out=sys.argv[2] if len(sys.argv)>2 else 'docs/fidelidad/ciudad.png'
m=json.load(open('data/benicassim.json'));L=json.load(open('docs/fidelidad/ciudad.json'))
ZONAS=[ # nombre, casillas x0,x1,z0,z1, sitio del rótulo
 ('Heliòpolis norte',(-7,4,11,14),(150,40)),
 ('Heliòpolis centro y El Palmerar',(-7,4,15,17),(130,30)),
 ('Heliòpolis sur y la Ratlla',(-7,4,18,24),(120,20)),
 ('La Parreta, Les Palmes y Montornés',(-20,-10,13,19),(-150,-150)),
 ('El Refugi',(-27,-24,9,14),(-40,-90)),
 ('La Bartola',(-26,-25,3,6),(-60,-60)),
 ('Montemolino',(-11,-10,0,3),(-190,-40)),
 ('Termalisme',(-7,-5,-11,-10),(40,-70))]
COLOR={'acabado':('#ffc233','Acabado completo'),'marcha':('#ff7a3d','Acabado en marcha'),
 'revisada':('#2fb8a6','Calles y edificios revisados'),'falta':('#8d8f98','Colocado con datos del mapa, sin repasar')}
def tramos(l):
    r=[]
    for n,z0,z1 in l:
        for v in m['roads']:
            if n in (v.get('name') or ''):
                r+=[(a,b) for a,b in zip(v['p'],v['p'][1:]) if min(a[1],b[1])<z1 and max(a[1],b[1])>z0]
    return r
HECHO,MARCHA=tramos(L['acabado']),tramos(L['marcha'])
def cerca(x,z,T,d=26):
    for a,b in T:
        l=(b[0]-a[0])**2+(b[1]-a[1])**2 or 1
        t=max(0,min(1,((x-a[0])*(b[0]-a[0])+(z-a[1])*(b[1]-a[1]))/l))
        if math.hypot(x-a[0]-t*(b[0]-a[0]),z-a[1]-t*(b[1]-a[1]))<d:return True
    return False
area=lambda p:abs(sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(p,p[1:]+p[:1])))/2
B=[];suma=Counter();num=Counter();zona=Counter();cas={}
for b in m['buildings']:
    p=b['p'];x=sum(q[0] for q in p)/len(p);z=sum(q[1] for q in p)/len(p)
    i,j=math.floor(x/180),math.floor(z/180);zn=None
    if cerca(x,z,HECHO):e='acabado'
    elif cerca(x,z,MARCHA):e='marcha'
    elif f'{i},{j}' in sect:e='revisada'
    else:
        e='falta';zn=next((n for n,(a,c,d,f),_ in ZONAS if a<=i<=c and d<=j<=f),None)
        k=zn or 'Casas sueltas';zona[k]+=1;cas.setdefault(k,set()).add((i,j))
    s=area(p);suma[e]+=s;num[e]+=1;B.append((p,e,x,z,zn))
T=sum(suma.values());pc=lambda e:100*suma[e]/T
S=2;W,H=1500*S,1330*S;g=math.radians(49);c,s_=math.cos(g),math.sin(g)
en=lambda x,z:(x*c-z*s_,-x*s_-z*c)
E=[en(x,z) for _,e,x,z,zn in B if e!='falta' or zn]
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
for orden in('falta','revisada','marcha','acabado'):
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
for t,sub,x,z,dx,dy,q in L['rotulos']:rot(t,sub,x,z,dx,dy,COLOR[q][0])
for n,_,(dx,dy) in ZONAS:
    q=[(x,z) for _,e,x,z,zn in B if zn==n]
    x=sorted(a for a,_ in q)[len(q)//2];z=sorted(a for _,a in q)[len(q)//2]
    rot(n,f'{zona[n]:,} edificios'.replace(',','.'),x,z,dx,dy,COLOR['falta'][0])
sx,sy=M[0]+30*S,M[3]-24*S
d.line([sx,sy-6*S,sx,sy,sx+k*1000,sy,sx+k*1000,sy-6*S],fill='#fff',width=S*2)
d.text((sx+k*500,sy-10*S),'1 km',font=F(14),anchor='mb',fill='#fff')
mk=Image.new('L',(W,H),0);ImageDraw.Draw(mk).rounded_rectangle(M,20*S,fill=255);im.paste(ca,(0,0),mk);d=ImageDraw.Draw(im)
d.text((30*S,26*S),'Brisa · Cómo está Benicàssim',font=F(30,True),fill='#f5f5f5')
x=30*S
for e in COLOR:
    v=pc(e);t=f'{v:.1f} %'.replace('.',',') if v<10 else f'{v:.0f} %'
    d.rounded_rectangle((x,82*S,x+22*S,104*S),5*S,fill=COLOR[e][0])
    d.text((x+32*S,80*S),t,font=F(20,True),fill='#fff');w=d.textlength(t,font=F(20,True))
    d.text((x+32*S,106*S),COLOR[e][1],font=F(15),fill='#c4c5ca')
    x+=32*S+max(w,d.textlength(COLOR[e][1],font=F(15)))+44*S
d.text((30*S,H-94*S),L['fecha']+' · Porcentajes sobre la superficie construida del municipio. Todas las zonas se pueden recorrer ya en el juego.',font=F(15),fill='#b9b9be')
d.text((30*S,H-68*S),L['nota'],font=F(15),fill='#b9b9be')
im.resize((W*3//4,H*3//4),Image.LANCZOS).save(out,optimize=True)
print({e:(num[e],round(pc(e),1)) for e in COLOR})
print({n:(zona[n],len(cas[n])) for n in zona})
