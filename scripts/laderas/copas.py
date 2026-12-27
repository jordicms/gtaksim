# Mide en la ortofoto la copa de cada árbol: centro y radio en metros del juego.
#   PNOA_DIR=<carpeta de mosaicos> python3 scripts/laderas/copas.py <zona> <salida.json>
# Cada mosaico es <nombre>.png a 0,25 m por punto, ya girado a los ejes del juego.
# Las imágenes solo se miran: no se guardan en el repositorio. PNOA CC BY 4.0 scne.es
import sys,json,os
import numpy as np
from PIL import Image,ImageDraw
Image.MAX_IMAGE_PIXELS=None
zona,salida=sys.argv[1:3]
# mosaico: origen y recorte que se aprovecha (x0,z0,x1,z1)
MOSAICOS={'montornes':[('montO',-3620,2860,(-3600,2880,-2880,3600))],
 'parreta':[('parN',-2720,2320,(-2700,2340,-1620,2960)),('parS',-2720,2940,(-2700,2960,-1620,3600))],
 'palmes':[('palO',-3620,2320,(-3600,2340,-2880,2880)),('palE',-2900,2320,(-2880,2340,-2700,3600))],
 'refugi':[('refN',-4880,1600,(-4860,1620,-4140,2160)),('refS',-4880,2140,(-4860,2160,-4140,2700))],
 'bartola':[('bart',-4700,520,(-4680,540,-4320,1260))],
 'montemolino':[('monte',-2000,-20,(-1980,0,-1620,720))],
 'heliopolis':[('hel1',-640,1940,(-540,1980,10,2590)),('hel3',-640,2580,(-540,2590,10,3230)),('hel4',0,2580,(10,2700,540,3230)),
  ('hel5',-420,3220,(-360,3230,230,3870)),('hel6',220,3220,(230,3230,890,3870)),('hel7',100,3860,(180,3870,890,4320))],
 'termalisme':[('term',-1280,-2000,(-1260,-1980,-720,-1620))]}
d=json.load(open('data/benicassim.json'));huertos=json.load(open('scripts/laderas/huertos.json')).get(zona,[])
def media(v,r):
    p=np.pad(v,((r+1,r),(r+1,r)),'edge');c=p.cumsum(0).cumsum(1);n=2*r+1
    return (c[n:,n:]-c[:-n,n:]-c[n:,:-n]+c[:-n,:-n])/n/n
def encoge(v,cruz):
    p=np.pad(v,1,constant_values=False);o=p[1:-1,1:-1]&p[:-2,1:-1]&p[2:,1:-1]&p[1:-1,:-2]&p[1:-1,2:]
    return o if cruz else o&p[:-2,:-2]&p[2:,2:]&p[:-2,2:]&p[2:,:-2]
arboles=[]
for nombre,x0,z0,(rx0,rz0,rx1,rz1) in MOSAICOS[zona]:
    im=np.asarray(Image.open(os.path.join(os.environ['PNOA_DIR'],nombre+'.png'))).astype(np.float32)
    H,W=im.shape[0]//2,im.shape[1]//2;q=im[:H*2,:W*2].reshape(H,2,W,2,3);a=q.mean((1,3));R,G,B=a[...,0],a[...,1],a[...,2];L=a.mean(2)
    gris=q.mean(4);fino=np.sqrt(np.maximum(0,media((gris**2).mean((1,3)),1)-media(gris.mean((1,3)),1)**2))
    exceso=media(G-np.maximum(R,B-2),1);luz=media(L,1)
    m=(exceso>1.2)&(luz<104)&(luz>24)&((fino>7.5)|(luz<62))&~((luz<44)&(exceso<3)&(fino<6))
    m=media(m.astype(np.float32),1)>.5
    P=lambda p:[((u-x0)*2,(v-z0)*2) for u,v in p]
    cerca=lambda p:any(x0<u<x0+W/2 and z0<v<z0+H/2 for u,v in p)
    def pinta(formas):
        k=Image.new('L',(W,H),0);g=ImageDraw.Draw(k)
        for f in formas:f(g)
        return np.asarray(k)>0
    m&=~pinta([lambda g,p=b['p']:g.polygon(P(p),fill=1) for b in d['buildings'] if cerca(b['p'])]+
      [lambda g,p=p:g.polygon(P(p),fill=1) for p in d['pools'] if cerca(p)]+
      [lambda g,r=r:g.line(P(r['p']),fill=1,width=max(1,int(r['w']*2))) for r in d['roads'] if not r['walk'] and cerca(r['p'])])
    campo=pinta([lambda g,p=p:g.polygon(P(p),fill=1) for _,_,p in huertos])
    rng=np.random.default_rng(7)
    def reparte(valor,radio,minimo,separa,tope):
        libre=np.ones((H,W),bool);n=int(tope*2)+1;yy,xx=np.mgrid[-n:n+1,-n:n+1];dd=np.hypot(yy,xx)*.5;sale=[]
        orden=np.argsort(-valor,axis=None)
        for i in orden[:int((valor>minimo).sum())]:
            j,u=divmod(int(i),W)
            if not libre[j,u] or j<=n or u<=n or j>=H-n-1 or u>=W-n-1:continue
            r=radio(j,u);libre[j-n:j+n+1,u-n:u+n+1]&=dd>separa(r);x,z=x0+u/2+.25,z0+j/2+.25
            if rx0<=x<rx1 and rz0<=z<rz1:sale.append((x,z,r,j,u))
        return sale
    # Monte y jardín: el mayor círculo que cabe en la copa, de mayor a menor.
    dt=np.zeros((H,W),np.float32);v=m&~campo
    for i in range(10):
        dt+=v*.5;v=encoge(v,i%2==0)
    valor=np.where(dt>=.9,dt+.012*(media(L,2)-media(L,7))+.12*rng.random((H,W)),0)
    grandes=[]
    for x,z,r,j,u in reparte(valor,lambda j,u:min(4.4,float(dt[j,u])+.4),.9,lambda r:max(1.6,1.42*r),6.4):
        c=a[max(0,j-2):j+3,max(0,u-2):u+3].mean((0,1));l,verde,tinte=c.mean(),c[1]-max(c[0],c[2]-2),(c[1]-c[2])/c.mean()
        # Lo pequeño pegado a una copa grande es su borde, no otra mata.
        if r<1.9 and any((x-X)**2+(z-Z)**2<(K+1.5)**2 for X,Z,K in grandes[-60000:] if abs(x-X)<7 and abs(z-Z)<7):continue
        if r>=1.9:grandes.append((x,z,r))
        kind='mata' if r<1.6 else 'pino' if l<82 or tinte>.2 else 'olivo'
        arboles.append([round(x,1),round(z,1),round(r,1),kind,round(float(l))])
    # Huertos: cada mancha oscura sobre la tierra, con la separación del marco de plantación.
    for kind,marco,p in huertos:
        k=pinta([lambda g:g.polygon(P(p),fill=1)]);s=np.where(k,media(L,9)-media(L,1)+1.4*(media(G-R,1)-media(G-R,9)),0)
        for x,z,r,j,u in reparte(s,lambda j,u:1.,3.2,lambda r:marco*.8,marco):
            claro=float(m[j-5:j+6,u-5:u+6].mean());r=1. if kind=='joven' else round(min(2.2,1.15+1.1*claro),1)
            arboles.append([round(x,1),round(z,1),r,kind,0])
json.dump(arboles,open(salida,'w'))
from collections import Counter
print(zona,len(arboles),dict(Counter(t[3] for t in arboles)))
