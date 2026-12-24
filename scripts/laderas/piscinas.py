# Ajusta el vaso de las piscinas nuevas a la lámina de agua de la ortofoto y
# deja los contornos para scripts/laderas/piscinas.mjs.
#   PNOA_DIR=<mosaicos> SALIDA=vasos.json python3 scripts/laderas/piscinas.py
import json,os,math
import numpy as np
from PIL import Image
O={'montO':(-3620,2860),'parN':(-2720,2320),'parS':(-2720,2940),'refN':(-4880,1600),'refS':(-4880,2140),'monte':(-2000,-20),'term':(-1280,-2000),
 'hel1':(-640,1940),'hel3':(-640,2580),'hel4':(0,2580),'hel5':(-420,3220),'hel7':(100,3860)}
R=json.load(open('scripts/laderas/piscinas.json'));d=json.load(open('data/benicassim.json'))
def recto(q):
    mejor=None
    for g in range(0,90,2):
        c,s=math.cos(math.radians(g)),math.sin(math.radians(g));u=q[:,0]*c+q[:,1]*s;v=q[:,1]*c-q[:,0]*s
        a,b=np.percentile(u,[3,97]);e,f=np.percentile(v,[3,97]);A=(b-a)*(f-e)
        if mejor is None or A<mejor[0]:mejor=(A,[[x*c-y*s,x*s+y*c] for x,y in((a,e),(b,e),(b,f),(a,f))],b-a,f-e)
    return mejor
fotos={}
def foto(k):
    if k not in fotos:fotos[k]=Image.open(os.path.join(os.environ['PNOA_DIR'],k+'.png')).convert('RGB')
    return fotos[k]
nuevas=[]
for k,x,z,forma,*radio in R['nuevas']:
    if radio:
        nuevas.append([[round(x+radio[0]*math.cos(t*math.pi/6),1),round(z+radio[0]*math.sin(t*math.pi/6),1)] for t in range(12)]);continue
    x0,z0=O[k];im=np.asarray(foto(k).crop([int((v-o)*4) for v,o in((x-11,x0),(z-11,z0),(x+11,x0),(z+11,z0))])).astype(float)
    B=im[...,2];r=im[...,0];g=im[...,1];m=(B-r>14)&(g-r>9)&(B>62)&(im.sum(2)>190)|(B-r>45)&(B>70)
    n=m.shape[0];c=n//2;ys,xs=np.nonzero(m);
    if not len(ys):print('sin agua',k,x,z);continue
    j=np.argmin((ys-c)**2+(xs-c)**2);st=[(int(ys[j]),int(xs[j]))];vis=set(st)
    while st:
        a,b=st.pop()
        for u,v in((a+1,b),(a-1,b),(a,b+1),(a,b-1)):
            if 0<=u<n and 0<=v<n and m[u,v] and (u,v) not in vis:vis.add((u,v));st.append((u,v))
    q=np.array([[x-11+(b+.5)/4,z-11+(a+.5)/4] for a,b in vis])
    if forma=='casco':
        P=sorted(map(tuple,q));cr=lambda o,a,b:(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0])
        def media(P):
            h=[]
            for a in P:
                while len(h)>1 and cr(h[-2],h[-1],a)<=0:h.pop()
                h.append(a)
            return h[:-1]
        ring=media(P)+media(P[::-1]);fino=[]
        for a in ring:
            if not fino or math.dist(a,fino[-1])>1.3:fino.append(a)
        ring=fino;txt=f'{len(ring)} puntos {len(q)/16:.0f} m2'
    elif forma=='redonda':
        cx,cz=q.mean(0);rr=min(3.4,max(1.3,math.sqrt(len(q)/16/math.pi)));ring=[[cx+rr*math.cos(t*math.pi/6),cz+rr*math.sin(t*math.pi/6)] for t in range(12)];txt='r %.1f'%rr
    else:
        A,ring,w,h=recto(q);txt='%.1f x %.1f llena %.2f'%(w,h,len(q)/16/A)
    print(k,x,z,forma,txt);nuevas.append([[round(float(a),1),round(float(b),1)] for a,b in ring])
nuevas+=R.get('formas',[])
json.dump(nuevas,open(os.environ['SALIDA'],'w'))
