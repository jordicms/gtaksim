# Desde la raíz: python3 scripts/fidelidad/tira.py <via> <s0> <s1> <alcance> <salida.jpg> [px/m] [perfil.jpg]
# Ortofoto enderezada a lo largo del eje almacenado de una vía: s de izquierda
# a derecha (sentido almacenado) y desvío transversal hacia abajo = derecha
# (k > 0). Marcas cada 2 m (cada 10 m resaltadas). Líneas magenta: límites de
# casilla (múltiplos de 180 m). Con [perfil.jpg] escribe además el perfil
# transversal promediado en ventanas de 20 m: los coches se difuminan y los
# bordillos y las líneas pintadas se quedan.
# Lee todos los mosaicos locales de PNOA de la carpeta PNOA_DIR, generados con
# scripts/viario-b2/mosaico.py (cada .png con su .png.json). No se guardan en
# el repositorio. PNOA 2024 CC-BY 4.0 scne.es.
import sys,json,math,os,glob
import numpy as np
from PIL import Image,ImageDraw
Image.MAX_IMAGE_PIXELS=None
rid=int(sys.argv[1]);s0=float(sys.argv[2]);s1=float(sys.argv[3]);reach=float(sys.argv[4]);out=sys.argv[5]
k=float(sys.argv[6]) if len(sys.argv)>6 else 12
perfil=sys.argv[7] if len(sys.argv)>7 else None
m=json.load(open('data/benicassim.json'));D=os.environ.get('PNOA_DIR','.')
r=next(t for t in m['roads'] if t['id']==rid);p=r['p']
mos=[]
for f in sorted(glob.glob(os.path.join(D,'*.png.json'))):
    j=json.load(open(f));mos.append((np.asarray(Image.open(f[:-5]).convert('RGB')),j['x0'],j['z0'],j['res']))
def px(x,z):
    for img,x0,z0,res in mos:
        u=(x-x0)/res;v=(z-z0)/res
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
def reglas(img,W):
    d=ImageDraw.Draw(img)
    for j in range(int(-reach),int(reach)+1):
        if j%2:continue
        v=H/2+j*k;col=(255,255,0) if j%10==0 else (255,255,255)
        for u0 in (0,W-10):d.line([(u0,v),(u0+10,v)],fill=col,width=1)
        d.text((12,v-5),str(j),fill=col)
    d.line([(0,H/2),(W,H/2)],fill=(255,60,60),width=1)
    return d
img=Image.fromarray(im);d=reglas(img,W)
for u in range(1,W):
    for ax in (0,1):
        if math.floor(xs[u-1][ax]/180)!=math.floor(xs[u][ax]/180):d.line([(u,0),(u,H)],fill=(255,0,255),width=1)
for s in range(int(math.ceil(s0/10)*10),int(s1)+1,10):
    u=(s-s0)*k;x,z,_,_=at(s);d.line([(u,0),(u,8)],fill=(255,255,255));d.text((u+2,2),'%d (%d,%d)'%(s,x,z),fill=(255,255,255))
img.save(out,quality=88)
if perfil:
    n=max(1,int((s1-s0)/20));cw=64
    pf=np.zeros((H,n*cw,3),dtype=np.uint8)
    for i in range(n):
        a=int(i*W/n);b=int((i+1)*W/n)
        pf[:,i*cw:(i+1)*cw]=np.median(im[:,a:b],axis=1)[:,None,:]
    pim=Image.fromarray(pf);d=reglas(pim,n*cw)
    for i in range(n):
        x,z,_,_=at(s0+(i+.5)*(s1-s0)/n);d.text((i*cw+14,2),'%d'%(s0+(i+.5)*(s1-s0)/n),fill=(0,255,255));d.text((i*cw+14,H-12),'%d,%d'%(x,z),fill=(0,255,255))
    pim.save(perfil,quality=90)
print(rid,r.get('name'),'L=%.0f'%L,W,H)
