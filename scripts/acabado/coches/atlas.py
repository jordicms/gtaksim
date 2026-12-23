"""Junta las texturas en un mapa: R brillo (raíz del lineal), G pintura, B metal.
Uso: python3 atlas.py lote.glb salida.webp"""
import sys,io,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image,ImageDraw
from leer import imagen
from lista import *
f,sal=sys.argv[1:];A=np.zeros((MAPA[1],MAPA[0],3),np.float32)
def abre(m,r):return np.asarray(Image.open(io.BytesIO(imagen(f,m,r))).convert('RGB').resize((1024,1024)),np.float32)/255
def pon(c,a):
    x,y,w,h=c;A[y:y+h,x:x+w]=np.stack([np.asarray(Image.fromarray(a[...,k]).resize((w,h),Image.BOX)) for k in range(3)],-1)
def capas(m,sin):
    c,r=abre(m,'color'),abre(m,'brillo');v=c.max(-1)
    pintura=(np.abs(r-np.array([1,.11,0]))).sum(-1)<.18;metal=(r[...,2]>.8)&(r[...,1]<.45)&~pintura
    ref=np.percentile(v[pintura],97)
    # Lo claro del techo y lo oscuro del costado es luz pintada: se suaviza y quedan juntas y huecos.
    b=np.where(pintura,np.clip(v/ref,0,1)**.27,v**1.1)
    if sin:b=np.where(metal,b*.42,b);metal=metal*.35
    return np.stack([b,pintura*1.,metal*1.],-1).astype(np.float32)
for n,(_,_,c,m,r,cr) in COCHES.items():
    pon(c,capas(m,n in SIN_CROMO))
    k,z=abre(r,'color'),abre(r,'brillo');b=k.mean(-1)**1.1
    pon(cr,np.stack([b,b*0,((z[...,2]>.8)&(b>.2))*.8],-1).astype(np.float32))
o=abre('Optics','color');pon(OPTICA,np.stack([o.max(-1)**1.1,o[...,0]*0,o[...,0]*0],-1))
# Matrículas con signos que no se leen: no son de nadie.
P=Image.new('RGB',(256,256),(235,0,0));d=ImageDraw.Draw(P);q=np.random.default_rng(4)
for i in range(4):
    y=i*64;d.rectangle((1,y+1,254,y+62),outline=(70,0,0),width=2);d.rectangle((3,y+3,24,y+60),fill=(110,0,0))
    for j,x in enumerate([38,64,90,116,156,182,208]):
        d.rectangle((x,y+12,x+18,y+50),fill=(40,0,0))
        for _ in range(2):a=x+3+int(q.integers(0,6));b=y+16+int(q.integers(0,18));d.rectangle((a,b,a+7,b+9),fill=(235,0,0))
x,y,w,h=PLACAS;A[y:y+h,x:x+w]=np.asarray(P,np.float32)/255
Image.fromarray(np.round(A*255).astype(np.uint8)).save(sal,quality=90,method=6);print(os.path.getsize(sal)//1024,'KB de mapa')
