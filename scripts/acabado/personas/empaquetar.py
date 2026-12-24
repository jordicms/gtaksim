"""Junta las piezas en src/acabado/gente/modelos.js. Uso: python3 empaquetar.py carpeta"""
import sys,os,json,gzip,glob
import numpy as np
d=sys.argv[1];sal=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../src/acabado/gente/modelos.js')
A={k:[] for k in ('pos','nor','ex','ii','ww','tri')};piezas={};v=t=0
def orden(tri,n):
    """Vértices en el orden en que se usan: aprovecha la caché y comprime mejor."""
    r=np.full(n,-1);k=0;o=[]
    for i in tri.ravel():
        if r[i]<0:r[i]=k;k+=1;o.append(i)
    return r,np.array(o)
def tiras(tri):
    """Orden de caras por vecindad."""
    n=tri.max()+1;de=[[] for _ in range(n)]
    for f,c in enumerate(tri):
        for i in c:de[i].append(f)
    vis=np.zeros(len(tri),bool);out=[]
    for f0 in range(len(tri)):
        if vis[f0]:continue
        cola=[f0];vis[f0]=True;h=0
        while h<len(cola):
            f=cola[h];h+=1;out.append(f)
            for i in tri[f]:
                for g in de[i]:
                    if not vis[g]:vis[g]=True;cola.append(g)
    return tri[out]
def limpia(tri,pos):
    """Quita migas sueltas de la reducción."""
    _,v=np.unique(np.round(pos*5000).astype(int),axis=0,return_inverse=True);T=v.ravel()[tri];p=np.arange(T.max()+1)
    def raiz(a):
        while p[a]!=a:p[a]=p[p[a]];a=p[a]
        return a
    for a,b,c in T:
        x=raiz(a);p[raiz(b)]=x;p[raiz(c)]=x
    r=np.array([raiz(a) for a in T[:,0]]);n=np.bincount(r)
    return tri[n[r]>min(8,n.max()-1)]
for f in sorted(glob.glob(d+'/*.npz')):
    z=np.load(f);n=os.path.basename(f)[:-4];L=[]
    for k in range(3):
        if f'tri{k}' not in z:break
        tri=tiras(limpia(z[f'tri{k}'],z[f'pos{k}']));r,o=orden(tri,len(z[f'pos{k}']));tri=r[tri]
        A['pos'].append(np.concatenate([np.round(z[f'pos{k}'][o]*16000),z[f'ex{k}'][o][:,:1]],1).astype('<i2'))
        A['nor'].append(np.concatenate([np.round(z[f'nor{k}'][o]*127),np.zeros((len(o),1))],1).astype('i1'))
        A['ex'].append(np.concatenate([z[f'ex{k}'][o][:,1:],np.zeros((len(o),2))],1).astype('u1'))
        w=np.round(z[f'ww{k}'][o]*255).astype(int);w[:,0]+=255-w.sum(1)
        A['ii'].append(z[f'ii{k}'][o].astype('u1'));A['ww'].append(w.astype('u1'));A['tri'].append((tri+v).astype('<u4'))
        L.append([t*3,len(tri)*3,v,len(o)]);v+=len(o);t+=len(tri)
    piezas[n]=L
B={k:np.concatenate(x) for k,x in A.items()}
ancho=2 if v<65536 else 4;B['tri']=B['tri'].astype('<u2' if ancho==2 else '<u4')
# diferencias por columna: comprimen mucho mejor
def dif(a):b=a.astype(np.int64);b[1:]-=a[:-1].astype(np.int64);return b
crudo=b''
for k in ('pos','tri'):
    x=B[k].reshape(-1,4 if k=='pos' else 1);y=(dif(x)&(0xffff if x.dtype.itemsize==2 else 0xffffffff)).astype('<u2' if x.dtype.itemsize==2 else '<u4');crudo+=y.T.tobytes()
for k in ('nor','ex','ii','ww'):crudo+=(dif(B[k])&255).astype('u1').T.tobytes()
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
juntas=json.load(open(os.path.join(d,'juntas.json')))
cab=dict(vertices=v,indices=t*3,ancho=ancho,piezas=piezas,juntas=juntas)
open(sal,'w').write('// Generado por scripts/acabado/personas. No se edita a mano. Las mallas van aparte, en assets/acabado.\nexport const cabecera='+json.dumps(cab,separators=(',',':'))+'\n')
open(os.path.join(os.path.dirname(sal),'../../../assets/acabado/gente.gz'),'wb').write(gzip.compress(crudo,9,mtime=0))
print(v,'vértices',t,'triángulos',len(crudo)//1024,'KB crudos',os.path.getsize(sal)//1024,'KB en el archivo')
