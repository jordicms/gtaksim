# Mosaico local de PNOA en coordenadas del juego, a 0,15 m por píxel:
# python3 scripts/viario-b2/mosaico.py x0 x1 z0 z1 salida.png
# Descarga teselas del WMS del IGN (capa OI.OrthoimageCoverage). PNOA CC-BY 4.0 scne.es.
import sys,math,io,json,urllib.request
import numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
x0,x1,z0,z1=map(float,sys.argv[1:5]);out=sys.argv[5];res=0.15
b=math.radians(49);c,s=math.cos(b),math.sin(b)
def ll(x,z):
    e=x*c-z*s;n=-x*s-z*c
    return 40.04734+n/111036,.06961+e/85335
cs=[ll(x,z) for x in (x0,x1) for z in (z0,z1)]
la0,la1=min(p[0] for p in cs)-2e-4,max(p[0] for p in cs)+2e-4
lo0,lo1=min(p[1] for p in cs)-2e-4,max(p[1] for p in cs)+2e-4
ppd_lat=111036/0.15;ppd_lon=85335/0.15
W=int((lo1-lo0)*ppd_lon);H=int((la1-la0)*ppd_lat)
nx=math.ceil(W/2800);ny=math.ceil(H/2800)
big=np.zeros((H,W,3),np.uint8);log=[]
for j in range(ny):
    for i in range(nx):
        u0=i*W//nx;u1=(i+1)*W//nx;v0=j*H//ny;v1=(j+1)*H//ny
        a0=lo0+u0/ppd_lon;a1=lo0+u1/ppd_lon;t1=la1-v0/ppd_lat;t0=la1-v1/ppd_lat
        url=f"https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=OI.OrthoimageCoverage&STYLES=&CRS=EPSG:4326&BBOX={t0:.8f},{a0:.8f},{t1:.8f},{a1:.8f}&WIDTH={u1-u0}&HEIGHT={v1-v0}&FORMAT=image/jpeg"
        d=urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'curl/8'}),timeout=120).read()
        big[v0:v1,u0:u1]=np.asarray(Image.open(io.BytesIO(d)).convert('RGB'))
        log.append({'bbox':[t0,a0,t1,a1],'w':u1-u0,'h':v1-v0,'url':url});print('tesela',i,j,len(d),flush=True)
xs=np.arange(x0,x1,res);zs=np.arange(z0,z1,res)
X,Z=np.meshgrid(xs,zs)
E=X*c-Z*s;N=-X*s-Z*c
U=np.clip(((.06961+E/85335-lo0)*ppd_lon).astype(int),0,W-1)
V=np.clip(((la1-(40.04734+N/111036))*ppd_lat).astype(int),0,H-1)
Image.fromarray(big[V,U]).save(out)
json.dump({'x0':x0,'z0':z0,'res':res,'teselas':log},open(out+'.json','w'))
print(out,len(xs),len(zs))
