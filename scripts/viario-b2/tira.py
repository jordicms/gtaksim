# Desde la raíz: python3 scripts/viario-b2/tira.py <via> <s0> <s1> <alcance> <salida> [px/m]
# Lee los mosaicos locales de PNOA de la carpeta PNOA_DIR (por defecto, la actual):
#   python3 scripts/viario-b2/mosaico.py -1640 -1240 -380 380 local.png
#   python3 scripts/viario-b2/mosaico.py -1280 -880 -380 380 b2.png
# Los mosaicos no se guardan en el repositorio. PNOA 2024 CC-BY 4.0 scne.es.
# Ortofoto enderezada: s a lo largo (izq->der, sentido almacenado), desvío transversal
# hacia abajo = derecha (k>0). Marcas cada 2 m (5 m resaltadas). Líneas magenta: límites de lote.
import sys,json,math,os
import numpy as np
from PIL import Image,ImageDraw
Image.MAX_IMAGE_PIXELS=None
rid=int(sys.argv[1]);s0=float(sys.argv[2]);s1=float(sys.argv[3]);reach=float(sys.argv[4]);out=sys.argv[5];k=float(sys.argv[6]) if len(sys.argv)>6 else 12
m=json.load(open('data/benicassim.json'));D=os.environ.get('PNOA_DIR','.')
r=next(t for t in m['roads'] if t['id']==rid);p=r['p']
A=np.asarray(Image.open(os.path.join(D,'local.png')).convert('RGB'));B=np.asarray(Image.open(os.path.join(D,'b2.png')).convert('RGB'))
def px(x,z):
    for img,x0 in ((B,-1280),(A,-1640)):
        u=(x-x0)/0.15;v=(z+380)/0.15
        if 0<=u<img.shape[1]-1 and 0<=v<img.shape[0]-1:return img[int(v),int(u)]
    return (0,0,0)
st=[0]
for i in range(1,len(p)):st.append(st[-1]+math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]))
L=st[-1];s1=min(s1,L) if s1>0 else L
def at(s):
    i=1
    while i<len(p)-1 and st[i]<s:i+=1
    t=(s-st[i-1])/(st[i]-st[i-1]);a,b=p[i-1],p[i]
    yw=math.atan2(b[0]-a[0],a[1]-b[1])
    return a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,math.cos(yw),math.sin(yw)
W=int((s1-s0)*k);H=int(2*reach*k)
im=np.zeros((H,W,3),dtype=np.uint8);xs=[]
for u in range(W):
    x,z,nx,nz=at(s0+u/k);xs.append((x,z))
    for v in range(H):
        d=(v-H/2)/k
        im[v,u]=px(x+nx*d,z+nz*d)
img=Image.fromarray(im);d=ImageDraw.Draw(img)
for j in range(int(-reach),int(reach)+1):
    if j%2:continue
    v=H/2+j*k;col=(255,255,0) if j%10==0 else (255,255,255)
    for u0 in (0,W-14):d.line([(u0,v),(u0+14,v)],fill=col,width=1)
    d.text((16,v-5),str(j),fill=col)
d.line([(0,H/2),(W,H/2)],fill=(255,60,60),width=1)
for u in range(1,W):
    for lim,ax in ((-1260,0),(-1080,0),(0,1),(-1620,0)):
        if (xs[u-1][ax]-lim)*(xs[u][ax]-lim)<=0:d.line([(u,0),(u,H)],fill=(255,0,255),width=1)
for s in range(int(math.ceil(s0/10)*10),int(s1)+1,10):
    u=(s-s0)*k;x,z,_,_=at(s);d.line([(u,0),(u,8)],fill=(255,255,255));d.text((u+2,2),'%d (%d,%d)'%(s,x,z),fill=(255,255,255))
img.save(out,quality=90)
print(rid,r.get('name'),'L=%.0f'%L,W,H)
