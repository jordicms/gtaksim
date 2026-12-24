"""Junta los coches en src/acabado/coches/modelos.js. Uso: python3 empaquetar.py carpeta mapa.webp"""
import sys,os,json,gzip
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from lista import COCHES
d,mapa=sys.argv[1:];sal=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../src/acabado/coches/modelos.js');os.makedirs(os.path.dirname(sal),exist_ok=True)
def tiras(tri):
    """Orden de caras por vecindad."""
    de=[[] for _ in range(tri.max()+1)];vis=np.zeros(len(tri),bool);out=[]
    for f,c in enumerate(tri):
        for i in c:de[i].append(f)
    for f0 in range(len(tri)):
        if vis[f0]:continue
        cola=[f0];vis[f0]=True
        for f in cola:
            out.append(f)
            for i in tri[f]:
                for g in de[i]:
                    if not vis[g]:vis[g]=True;cola.append(g)
    return tri[out]
A=dict(pos=[],nor=[],uv=[],tri=[]);cab={};v=t=0
for n in [*COCHES,'furgoneta']:
    p={}
    for k in('cuerpo0','vidrio0','cuerpo1','entero2','rueda0','rueda1'):
        z=np.load(f'{d}/{n}_{k}.npz');I=tiras(z['I']);_,q=np.unique(I.ravel(),return_index=True);o=I.ravel()[np.sort(q)];r=np.full(len(z['P']),-1);r[o]=np.arange(len(o));I=r[I]
        A['pos'].append(np.c_[np.round(z['P'][o]*1e4),z['C'][o]].astype('<i2'));A['nor'].append(np.c_[np.round(z['N'][o]*127),np.round(z['L'][o]*127)].astype('i1'))
        A['uv'].append(np.round(z['U'][o]*65535).astype('<u2'));A['tri'].append((I+v).astype('<u4'));p[k]=[t*3,len(I)*3];v+=len(o);t+=len(I)
    cab[n]=dict(ejes=np.round(np.load(f'{d}/{n}.ejes.npy'),3).tolist(),piezas=p)
B={k:np.concatenate(x) for k,x in A.items()};ancho=2 if v<65536 else 4;B['tri']=B['tri'].reshape(-1,1).astype('<u2' if ancho==2 else '<u4')
crudo=b''
for k in('pos','uv','tri','nor'):
    x=B[k];y=x.astype(np.int64);y[1:]-=x[:-1].astype(np.int64);u={1:'u1',2:'<u2',4:'<u4'}[x.dtype.itemsize]
    crudo+=(y&(256**x.dtype.itemsize-1)).astype(u).T.tobytes()
c=dict(vertices=v,indices=t*3,ancho=ancho,coches=cab)
open(sal,'w').write('// Generado por scripts/acabado/coches. No se edita a mano. Autores y licencias en CREDITOS.md.\n// Las mallas y la lámina van aparte, en assets/acabado.\nexport const cabecera='+json.dumps(c,separators=(',',':'))+"\n")
for nombre,x in(('coches',crudo),('lamina-coches',open(mapa,'rb').read())):open(os.path.join(os.path.dirname(sal),'../../../assets/acabado',nombre+'.gz'),'wb').write(gzip.compress(x,9,mtime=0))
print(v,'vértices',t,'triángulos ·',os.path.getsize(sal)//1024,'KB en el archivo')
