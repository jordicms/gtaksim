# Lee en la ortofoto qué hay en el campo junto a las carreteras y escribe src/campo/datos.js.
#   node scripts/campo/casillas.mjs > casillas.json
#   PNOA_DIR=<carpeta> python3 scripts/campo/tipos.py casillas.json
# Cada bloque de 540 m es <i>_<j>.jpg, con 2160 puntos de lado y girado a los ejes del
# juego. Las imágenes solo se miran: no se guardan aquí. PNOA CC BY 4.0 scne.es
# . nada  s tierra con alguna mata  m matas  M matorral  p pinos claros  P pinar  h huerto
import json,os,sys,math
import numpy as np
from PIL import Image,ImageDraw
DIR=os.environ['PNOA_DIR']+'/'
def media(v,r):
    p=np.pad(v.astype(float),((r+1,r),(r+1,r)),'edge');c=p.cumsum(0).cumsum(1);n=2*r+1
    return (c[n:,n:]-c[:-n,n:]-c[n:,:-n]+c[:-n,:-n])/n/n
def cel(v):return v.reshape(45,24,45,24).mean((1,3))
fx=np.fft.fftfreq(96,.5);FX,FY=np.meshgrid(fx,fx);Q=np.hypot(FX,FY);w=np.hanning(96);w=w[:,None]*w[None]
MEDIO=(FY>0)|((FY==0)&(FX>0));OK=(Q>1/9.2)&(Q<1/2.6)&MEDIO;TOT=(Q>1/14)&(Q<.7)&MEDIO
def pico(e):
    u=np.unravel_index(e.argmax(),e.shape);ii=[(u[0]+a)%96 for a in(-1,0,1)];jj=[(u[1]+b)%96 for b in(-1,0,1)]
    s=e[np.ix_(ii,jj)];x=(s*FX[np.ix_(ii,jj)]).sum()/max(1e-9,s.sum());y=(s*FY[np.ix_(ii,jj)]).sum()/max(1e-9,s.sum())
    return s.sum(),x,y
def leer(k):
    return np.asarray(Image.open(DIR+f'{k}.jpg').convert('RGB').resize((1080,1080),Image.BOX)).astype(float)
def bloque(k):
    a=leer(k);R,G,B=a[...,0],a[...,1],a[...,2];L=a.mean(2);Lm=media(L,20)
    # algunas hojas de la ortofoto salen más azules: se mide lo verde contra su propia sombra
    o=L<72;db=max(0,4-np.median((G-B)[o]));dr=max(0,1-np.median((G-R)[o]))
    V=(G+dr>R-6)&(G+db>B+1)&((L<92)|((L<Lm-8)&(L<116)))
    copa=media(V,2)>.76;grande=media(V,4)>.8
    f,c,g=cel(V),cel(copa),cel(grande);sat=cel(R-B);l=cel(L)
    D=L-media(L,12);osc=D<-9;o=cel(osc);amp=np.sqrt(cel(D*D))
    P=np.pad(D,48,'reflect');s1=np.zeros((45,45));s2=np.zeros((45,45));F1=np.zeros((45,45,2));F2=np.zeros((45,45,2))
    for i in range(45):
        for j in range(45):
            q=P[i*24+12:i*24+108,j*24+12:j*24+108]*w;E=np.abs(np.fft.fft2(q))**2;t=E[TOT].sum()+1e-6
            e=np.where(OK,E,0);s,x,y=pico(e);s1[i,j]=s/t;F1[i,j]=x,y
            n=math.hypot(x,y)+1e-9;cr=np.abs(FX*y-FY*x)/(np.maximum(Q,1e-6)*n);e=np.where(cr>.7,e,0);s,x,y=pico(e);s2[i,j]=s/t;F2[i,j]=x,y
    # coherencia: cuántos vecinos tienen la misma fila
    coh=np.zeros((45,45))
    for i in range(45):
        for j in range(45):
            n=m=0
            for u in range(max(0,i-2),min(45,i+3)):
                for v in range(max(0,j-2),min(45,j+3)):
                    if (u,v)==(i,j):continue
                    n+=1;x=F1[u,v];y=F1[i,j]
                    if min(np.hypot(*(x-y)),np.hypot(*(x+y)))<.022:m+=1
            coh[i,j]=m/n
    paso=1/np.maximum(np.hypot(F1[...,0],F1[...,1]),.05)
    H=(coh>.42)&(s1>.07)&(amp>9)&(o>.1)&(paso>3.4)
    H=(H&(media(H,1)*9>3.5))|(media(H,1)*9>5.5)
    T=np.full((45,45),'s',dtype='<U1')
    T[f>.06]='m';T[f>.17]='M';T[(c>.1)&(g>.04)]='p';T[(c>.36)&(g>.2)]='P'
    T[(sat<17)&(l>112)&(f<.06)]='.'
    T[H]='h'
    return a,T,dict(f=f,c=c,g=g,sat=sat,l=l,s1=s1,s2=s2,F1=F1,F2=F2,o=o,amp=amp,coh=coh,osc=osc)
d=json.load(open('data/benicassim.json'));J=json.load(open(sys.argv[1]))
cas=set(J['casillas'])
vias=[(r['p'],r['w']) for r in d['roads'] if r.get('p')]+[(q[1],7) for t in('tracks','walls','borders') for q in d[t] if q[0]=='rail']
ruta=[r['p'] for r in d['roads'] if r['kind'] in('trunk','motorway') or 'Carretera del Desert' in (r.get('name') or '')]+[q[1] for t in('tracks','walls','borders') for q in d[t] if q[0]=='rail']
ed={}
for b in d['buildings']:
    k='%d,%d'%(math.floor(b['p'][0][0]/180),math.floor(b['p'][0][1]/180));ed[k]=ed.get(k,0)+1
def lineas(ps,i,j,ancho):
    m=Image.new('L',(1080,1080),0);D=ImageDraw.Draw(m)
    for p,w in ps:
        q=[((x-i*540)*2,(z-j*540)*2) for x,z in p]
        if max(a for a,_ in q)<-200 or min(a for a,_ in q)>1280 or max(b for _,b in q)<-200 or min(b for _,b in q)>1280:continue
        D.line(q,fill=1,width=max(1,int(ancho(w)*2)))
    return np.asarray(m).astype(float)
def casas(i,j):
    m=Image.new('L',(1080,1080),0);D=ImageDraw.Draw(m)
    for b in d['buildings']:
        q=[((x-i*540)*2,(z-j*540)*2) for x,z in b['p']]
        if len(q)>2 and max(a for a,_ in q)>0 and min(a for a,_ in q)<1080 and max(z for _,z in q)>0 and min(z for _,z in q)<1080:D.polygon(q,fill=1)
    return np.asarray(m).astype(float)
salida={};huertos=[];cuenta={}
for k in sorted(J['bloques']):
    i,j=map(int,k.split(','));n=f'{i}_{j}'
    if not os.path.exists(DIR+f'{n}.jpg'):print('falta',n);continue
    a,T,x=bloque(n)
    via=cel(lineas(vias,i,j,lambda w:w+9));cerca=cel(lineas([(p,0) for p in ruta],i,j,lambda w:90))
    casa=media(cel(casas(i,j)),1)
    base=np.full((45,45),'s',dtype='<U1');f,c,g=x['f'],x['c'],x['g']
    base[f>.06]='m';base[f>.17]='M';base[(c>.1)&(g>.04)]='p';base[(c>.36)&(g>.2)]='P';base[(x['sat']<17)&(x['l']>112)&(f<.06)]='.'
    H=(T=='h')
    # las rayas de la calzada, los setos cortavientos y lo pegado a una vía no son huerto
    X=i*540+6+12*np.arange(45)[None];Z=j*540+6+12*np.arange(45)[:,None]
    H&=~((X>-1760)&(X<-1100)&(Z>4040)&(Z<4860));H&=via<.45;H&=x['o']>.05
    H&=media(H,1)*9>3
    T=np.where(H,'h',base)
    # huertos: grupos de cuadros vecinos con las mismas filas
    G=np.full((45,45),-1);F1,F2=x['F1'],x['F2']
    for u in range(45):
        for v in range(45):
            if not H[u,v] or G[u,v]>=0:continue
            cola=[(u,v)];G[u,v]=len(huertos);miembros=[]
            while cola:
                p=cola.pop();miembros.append(p)
                for q in((p[0]+1,p[1]),(p[0]-1,p[1]),(p[0],p[1]+1),(p[0],p[1]-1)):
                    if 0<=q[0]<45 and 0<=q[1]<45 and H[q] and G[q]<0:
                        y=F1[q];z=F1[p]
                        if min(np.hypot(*(y-z)),np.hypot(*(y+z)))<.03:G[q]=len(huertos);cola.append(q)
            if len(miembros)<6:
                for p in miembros:T[p]=base[p] if base[p]!='.' else 's';G[p]=-2
                continue
            r=np.array([F1[p]*(1 if F1[p]@F1[miembros[0]]>0 else -1) for p in miembros]);m1=np.median(r,0)
            y0=F2[miembros[len(miembros)//2]];r=np.array([F2[p]*(1 if F2[p]@y0>0 else -1) for p in miembros]);m2=np.median(r,0)
            s1=np.median([x['s1'][p] for p in miembros]);s2=np.median([x['s2'][p] for p in miembros])
            mk=np.zeros((1080,1080),bool)
            for p in miembros:mk[p[0]*24:p[0]*24+24,p[1]*24:p[1]*24+24]=True
            o=mk&x['osc'];t=a[o].mean(0);cub=o.sum()/mk.sum()
            fila=1/np.hypot(*m1);pie=1/np.hypot(*m2)
            # sin segunda dirección clara, o si es un armónico, árboles a dos tercios de la fila
            if s2<.02 or pie<2.4 or pie>8.5:pie=max(2.6,fila*.62)
            verde=t[1]-t[0]>3 or t.mean()<74
            radio=min(.52*min(fila,pie)+.12,max(.75,math.sqrt(cub*1.25*fila*pie/math.pi)))
            huertos.append([round(math.degrees(math.atan2(m1[1],m1[0]))),round(fila,1),round(pie,1),round(radio,1),1 if verde else 0])
    cod={'.':'.','s':'s','m':'m','M':'M','p':'p','P':'P'}
    for ci in range(3):
        for cj in range(3):
            kk=f'{i*3+ci},{j*3+cj}'
            if kk not in cas:continue
            urb=ed.get(kk,0)>12;L=[]
            for u in range(cj*15,cj*15+15):
                for v in range(ci*15,ci*15+15):
                    t=T[u,v]
                    if casa[u,v]>.02 and t in 'hm':t='s'
                    if urb and (cerca[u,v]<.05 or casa[u,v]>0):t='.'
                    if t=='h':t=('h',int(G[u,v])) if G[u,v]>=0 else 's'
                    L.append(t);cuenta[t if isinstance(t,str) else 'h']=cuenta.get(t if isinstance(t,str) else 'h',0)+1
            salida[kk]=L
# texto: repeticiones con número; los huertos, por letra de una lista propia de la casilla
txt=[]
for kk,L in salida.items():
    hs=[];q=[]
    for t in L:
        if not isinstance(t,str):
            if t[1] not in hs:hs.append(t[1])
            t='abcdefghijklnoqrtuvwxyz'[min(22,hs.index(t[1]))]
        q.append(t)
    r='';u=0
    while u<225:
        v=u
        while v<225 and q[v]==q[u]:v+=1
        r+=q[u]+(str(v-u) if v-u>1 else '');u=v
    if set(q)=={'.'}:continue
    txt.append((kk,r,hs))
us=sorted({h for *_,hs in txt for h in hs});ren={h:n for n,h in enumerate(us)}
C=[[k,r,[ren[h] for h in hs]] for k,r,hs in txt];H=[huertos[h] for h in us]
print(len(txt),'casillas',len(us),'huertos',cuenta,'bytes',sum(len(r)+14 for _,r,_ in txt)+len(us)*18)
# Hileras de cipreses, trazadas a mano sobre dos ampliaciones de la ortofoto.
a=lambda x,y:(round(-1660+x*.29474,1),round(4310+y*.29474,1));b=lambda x,y:(round(-1650+x*.2875,1),round(3890+y*.2875,1))
A='''105,15,0,270 135,310,85,500 85,520,0,815 318,0,240,318 230,355,180,535 175,565,130,730 125,750,80,900 78,915,38,1060 510,10,415,380,1 1000,0,740,330 715,365,530,590,1 1160,60,890,415 880,430,595,795 585,810,440,998 820,370,530,740,1 1360,25,1285,120,1 1275,145,1045,420,1 1015,460,710,855,1 655,920,390,1262,1 390,1290,360,1320,1 1375,285,1120,600,1 1130,600,845,975 1400,540,1020,1040 985,1080,680,1490 1420,735,1095,1165 1095,1180,800,1555 1440,965,1245,1265 1240,1285,985,1670 1445,1200,1350,1330 1340,1355,1095,1735 790,955,670,1115 645,1145,490,1350 885,1030,740,1215 735,1230,590,1425 340,1390,320,1450 318,1475,295,1565 295,1575,262,1705 260,1715,230,1855 1900,160,1760,325'''
B='''590,550,510,735,1 500,765,395,1015 570,870,495,1040,1 405,1055,340,1290 335,1305,270,1545 890,652,1110,607 1135,600,1230,572,1 1100,615,965,780 960,790,830,955 1040,885,800,1195 1300,765,1175,905 815,1265,665,1450 885,1300,635,1615 1090,1230,980,1360 1025,1415,905,1560 1300,1350,1190,1480'''
L=[]
for t,f in((A,a),(B,b)):
    for q in t.split():
        v=list(map(float,q.split(',')));L.append([*f(*v[:2]),*f(*v[2:4])]+([1] if len(v)>4 else []))
j=lambda v:json.dumps(v,separators=(',',':'))
def filas(l,s=','):
    o=[];w=''
    for x in l:
        if len(w)+len(x)>140 and w:o.append(w);w=''
        w+=x+s
    return '\n'.join(o+[w.rstrip(s)])
open('src/campo/datos.js','w').write('''// Generado por scripts/campo/tipos.py con la ortofoto PNOA 2024. No editar.
// Cada huerto: giro de las filas en grados, metros entre filas y entre árboles, radio
// de la copa, y 1 si es de hoja verde oscura (cítrico) o 0 si es gris (olivo, almendro).
export const huertos=[
'''+filas([j(h) for h in H])+'''
]
// Hileras de cipreses: de X, Z a X, Z, y un 1 si son ralas.
export const setos=[
'''+filas([j(l) for l in L])+'''
]
// Casilla de 180 m: sus 225 cuadros con repeticiones, y sus huertos.
export const casillas={
'''+',\n'.join(f"'{k}':['{r}'"+(','+j(h) if h else '')+']' for k,r,h in C)+'''
}
''')
