"""Dentro de Blender: coloca, aligera y guarda cada coche en tres niveles.
blender -b --python taller.py -- lote.glb furgoneta.glb carpeta"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import bpy,numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from leer import mallas,imagen
from lista import *
LOTE,VAN,SAL=sys.argv[sys.argv.index('--')+1:];os.makedirs(SAL,exist_ok=True)
# Clases: lo que el sombreado necesita saber de cada triángulo.
CHAPA,VIDRIO,FARO,PILOTO,INTER,MARCHA,RUEDA,LACA,PLASTICO,GOMA,LLANTA,REJILLA,PLACA=range(13)
nor=lambda v:v/np.maximum(1e-9,np.linalg.norm(v,axis=-1,keepdims=True))
def pasa(m,A):
    P=(np.c_[m['P'],np.ones(len(m['P']))]@A.T)[:,:3];N=nor(m['N']@np.linalg.inv(A[:3,:3]))
    return P,N,m['U'],m['I'] if np.linalg.det(A[:3,:3])>0 else m['I'][:,::-1]
def casilla(U,c):
    # Medio punto de margen para que los niveles lejanos no mezclen vecinos.
    x,y,w,h=c;U=np.clip(U,1.5/w,1-1.5/w);return np.c_[(x+U[:,0]*w)/MAPA[0],(y+U[:,1]*h)/MAPA[1]]
class Malla:
    def __init__(s,P,N,U,I,clase,luz=None):s.P,s.N,s.U,s.I=P,N,U,I;s.C=np.broadcast_to(clase,len(P)).astype(np.uint8);s.L=np.ones(len(P)) if luz is None else luz
    def caras(s,q):
        I=s.I[q];u,r=np.unique(I,return_inverse=True);return Malla(s.P[u],s.N[u],s.U[u],r.reshape(-1,3),s.C[u],s.L[u])
def une(L):
    L=[m for m in L if len(m.I)];o=np.cumsum([0]+[len(m.P) for m in L])
    return Malla(*[np.concatenate([getattr(m,k) for m in L]) for k in 'PNU'],np.concatenate([m.I+a for m,a in zip(L,o)]),np.concatenate([m.C for m in L]),np.concatenate([m.L for m in L]))
arbol=lambda m:BVHTree.FromPolygons(m.P.tolist(),m.I.tolist())
def esfera(n):
    i=np.arange(n)+.5;y=1-2*i/n;a=i*np.pi*(3-5**.5);r=np.sqrt(1-y*y);return np.c_[r*np.cos(a),y,r*np.sin(a)]
def visibles(m,todo,abajo):
    """Caras que se ven desde fuera."""
    b=arbol(todo);D=[Vector(d) for d in esfera(90) if d[1]>abajo];r=np.zeros(len(m.I),bool)
    T=m.P[m.I];c=T.mean(1);n=nor(np.cross(T[:,1]-T[:,0],T[:,2]-T[:,0]))
    for i in range(len(c)):
        v=Vector(n[i])
        for d in D:
            if d.dot(v)>.05 and b.ray_cast(Vector(c[i])+v*.002+d*.001,d,9)[0] is None:r[i]=True;break
    return m.caras(r)
def aligera(m,caras):
    """Reduce soldando por posición y recupera las normales del original."""
    if len(m.I)<=caras or len(m.I)<16:return m
    _,q,r=np.unique(np.round(m.P*2e4).astype(int),axis=0,return_index=True,return_inverse=True);r=r.ravel();I=r[m.I]
    ok=(I[:,0]!=I[:,1])&(I[:,1]!=I[:,2])&(I[:,0]!=I[:,2]);I=I[ok];J=m.I[ok]
    e=bpy.data.meshes.new('x');e.from_pydata(m.P[q].tolist(),[],I.tolist())
    # Blender descarta caras repetidas: se casan por sus tres vértices.
    u=e.uv_layers.new(name='u')
    uv={tuple(a):b for a,b in zip(I.tolist(),J.tolist())}
    for p in e.polygons:
        k=tuple(p.vertices);j=uv.get(k)
        if j:
            for l,v in zip(p.loop_indices,j):u.data[l].uv=m.U[v]
    o=bpy.data.objects.new('x',e);bpy.context.collection.objects.link(o)
    d=o.modifiers.new('d','DECIMATE');d.ratio=caras/len(I);d.use_collapse_triangulate=True
    f=o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh()
    n=len(f.polygons);P=np.empty(len(f.vertices)*3);f.vertices.foreach_get('co',P);P=P.reshape(-1,3)
    V=np.empty(n*3,int);f.loops.foreach_get('vertex_index',V);U=np.empty(n*6);f.uv_layers[0].data.foreach_get('uv',U);U=U.reshape(-1,2);X=P[V]
    T=X.reshape(-1,3,3);cn=nor(np.cross(T[:,1]-T[:,0],T[:,2]-T[:,0]));c=T.mean(1)
    b=arbol(m);N=np.empty((n*3,3));L=np.empty(n*3);C=np.empty(n*3,np.uint8)
    for i in range(n*3):
        z=X[i]*.8+c[i//3]*.2;h,_,k,_=b.find_nearest(Vector(z));t=m.I[k];Q=m.P[t];h=np.array(h)
        w=np.linalg.lstsq(np.r_[Q.T,[[1,1,1]]],np.r_[h,1],rcond=None)[0].clip(0,1);w/=w.sum()
        a=nor(w@m.N[t]);N[i]=a if a@cn[i//3]>.35 else cn[i//3];L[i]=w@m.L[t];C[i]=m.C[t[0]]
    bpy.data.objects.remove(o)
    return Malla(X,N,U,np.arange(n*3).reshape(-1,3),C,L)
def grupos(m):return [m.caras((m.C[m.I]==k).all(1)) for k in np.unique(m.C)]
def reduce(m,total):
    G=grupos(m);n=sum(len(g.I) for g in G)
    return une([aligera(g,max(12 if g.C[0] in(FARO,PILOTO,INTER,PLACA) else 24,round(total*len(g.I)/n))) for g in G])
def placas(m,alto):
    """Una matrícula delante y otra detrás, en la zona más lisa y siguiendo la curva del paragolpes."""
    b=arbol(m);R=[];w=.26;h=.055;xs=np.linspace(-w,w,9)
    for s,A in ((-1,alto[0]),(1,alto[1])):
        mejor=None
        for y in A:
            z=[]
            for x in xs:
                g=[b.ray_cast(Vector((x,y+d,s*4)),Vector((0,0,-s)),8)[0] for d in np.linspace(-h,h,7)];z.append([q.z*s if q else -9 for q in g])
            z=np.array(z);c=z.max(1)
            if z.min()<1:continue
            k,a=np.polyfit(xs**2,c,1);f=a+k*xs**2;a+=(c-f).max();q=(a+k*xs**2-z.min(1)).max()
            if mejor is None or q<mejor[0]-.004:mejor=(q,y,a+k*xs**2+.007)
        q,y,z=mejor;X=[];U=[];N=[]
        # u crece de izquierda a derecha visto desde fuera.
        for j in range(9):
            x=xs[j];t=(x+w)/(2*w)*s*1.;t=t if s>0 else 1+t
            for d,e in((-h,1.),(h,0.)):X.append([x,y+d,z[j]*s]);U.append([t,e]);N.append([x*.8,0,s*1.])
        I=[]
        for j in range(8):
            a=j*2;I+=[[a,a+2,a+3],[a,a+3,a+1]] if s>0 else [[a,a+3,a+2],[a,a+1,a+3]]
        R.append(Malla(np.array(X),nor(np.array(N)),np.array(U),np.array(I),PLACA));print('   placa',s,round(y,2),round(z[4],2),'desnivel',round(q,3))
    return R
def guarda(n,m):
    """Suelda esquinas iguales y guarda."""
    g=127 if n.endswith('0') else 9 # de lejos bastan normales parecidas
    k=np.c_[np.round(m.P*1e4),np.round(m.N*g),np.round(m.U*16000),m.C,np.round(m.L*255)].astype(int)
    _,q,r=np.unique(k,axis=0,return_index=True,return_inverse=True);I=r.ravel()[m.I];I=I[(I[:,0]!=I[:,1])&(I[:,1]!=I[:,2])&(I[:,0]!=I[:,2])]
    np.savez(f'{SAL}/{n}.npz',P=m.P[q],N=m.N[q],U=m.U[q],C=m.C[q],L=m.L[q],I=I);print('  ',n,len(I),'triángulos',len(q),'vértices',m.P.min(0).round(2),m.P.max(0).round(2))
def niveles(n,cuerpo,vidrio,rueda,ejes,metas):
    guarda(n+'_cuerpo0',cuerpo);guarda(n+'_vidrio0',vidrio)
    fuera=visibles(une([cuerpo,vidrio]),une([cuerpo,vidrio]),-.15);print('   de fuera',len(fuera.I),'de',len(cuerpo.I)+len(vidrio.I))
    guarda(n+'_cuerpo1',reduce(fuera,metas[0]))
    guarda(n+'_rueda0',rueda);cara=visibles(rueda,rueda,-2);r1=reduce(rueda,metas[1]);guarda(n+'_rueda1',r1)
    r2=reduce(rueda,40);L=[reduce(fuera,metas[2])]
    for x,y,z in ejes:
        s=1 if x<0 else -1;L.append(Malla(r2.P*[s,1,s]+[x,y,z],r2.N*[s,1,s],r2.U,r2.I,r2.C,r2.L))
    guarda(n+'_entero2',une(L));np.save(f'{SAL}/{n}.ejes.npy',np.array(ejes))
im=bpy.data.images
def optica(U,I):
    """Color medio de cada cara en la lámina de ópticas."""
    global LAMINA
    if 'LAMINA' not in globals():
        t=SAL+'/optica.jpg';open(t,'wb').write(imagen(LOTE,'Optics','color'));i=im.load(t);w,h=i.size;LAMINA=np.array(i.pixels[:]).reshape(h,w,4)[::-1,:,:3]
    h,w,_=LAMINA.shape;T=U[I];s=0
    for a in np.random.default_rng(1).dirichlet((1,1,1),24):
        q=(T*a[None,:,None]).sum(1);s=s+LAMINA[np.clip(q[:,1]*h,0,h-1).astype(int),np.clip(q[:,0]*w,0,w-1).astype(int)]
    return s/24
M=mallas(LOTE)
for n,(cuerpo,esc,cel,_,rueda,celr) in COCHES.items():
    b=next(m for m in M if m['nombre']==cuerpo and m['mat'].startswith('Body'));k=e=esc/1000
    # Del modelo (morro en −y, z arriba) al juego (morro en −z, y arriba).
    A=np.array([[-e,0,0,0],[0,0,k,0],[0,k,0,0],[0,0,0,1.]])@np.linalg.inv(b['M']);piezas=[]
    P0=b['P'].min(0)-60;P1=b['P'].max(0)+60;ejes=[];R=None;visto=set()
    for m in M:
        if m['nodo']==b['nodo']:
            P,N,U,I=pasa(m,A@m['M'])
            if m['mat'].startswith('Glass'):vidrio=Malla(P,N,U*0,I,VIDRIO)
            elif m['mat'].startswith('Optics'):
                c=optica(U,I);z=P[I].mean(1)[:,2];rojo=(c[:,0]>1.9*c[:,1]);ambar=~rojo&(c[:,0]>1.6*c[:,2]+.05)&(c[:,1]>c[:,2])
                q=np.where(rojo&(z>0),PILOTO,np.where(rojo|ambar,INTER,np.where(z<0,FARO,MARCHA)));o=Malla(P,N,casilla(U,OPTICA),I,FARO)
                for t in np.unique(q):x=o.caras(q==t);x.C[:]=t;piezas.append(x)
            else:piezas.append(Malla(P,N,casilla(U,cel),I,CHAPA))
        elif m['nombre'].startswith('Wheel') and m['mat']==rueda:
            c=(np.linalg.inv(b['M'])@m['M']@np.r_[(m['P'].min(0)+m['P'].max(0))/2,1])[:3]
            if (c>P0).all() and (c<P1).all() and m['nodo'] not in visto:
                visto.add(m['nodo']);x,y,z=(A@b['M']@np.r_[c,1])[:3];ejes.append((x,y,z))
                if x<0 and R is None:
                    P,N,U,I=pasa(m,A@m['M']);R=Malla(P-[x,y,z],N,casilla(U,celr),I,RUEDA)
    ejes.sort(key=lambda p:(p[2]>0,p[0]>0));print(n,'ejes',np.round(ejes,2).tolist())
    c=une(piezas);P=placas(c,([.34,.38,.42,.46,.5,.54],[.4,.5,.6,.7,.8,.9,1.]))
    for p in P:p.U=casilla(p.U,PLACAS)*1
    niveles(n,une([c]+P),vidrio,R,ejes,(2400,190,420))
# Furgoneta: sin texturas, así que la sombra de los huecos se calcula aquí.
V=mallas(VAN);F=FURGONETA;A=np.array([[-F,0,0,0],[0,F,0,1.51*F],[0,0,-F,.07*F],[0,0,0,1.]]);D=dict(LightW=FARO,CarPaint=LACA,Plastic=PLASTICO,LightR=PILOTO,Glass=VIDRIO,LightO=INTER,Grill=REJILLA)
P=[];ejes=[];rueda=[]
for m in V:
    X,N,U,I=pasa(m,A@m['M']);t=m['mat']
    if m['nombre']=='CarBody' and t in D:
        X[:,1]-=.07 # el original va muy alto sobre las ruedas
        x=Malla(X,N,U*0,I,D[t])
        if t=='LightW':
            z=X[I].mean(1)[:,2];y=x.caras(z>0);y.C[:]=MARCHA;x=x.caras(z<=0)
            if len(y.I):P.append(y)
        if t=='Glass':vidrio=x
        else:P.append(aligera(x,1700) if t=='Plastic' else x)
    elif m['nombre'].startswith('WheelRL') and t=='Rubber':ejes.append((X.min(0)+X.max(0))/2)
W=[m for m in V if m['nombre'] in('WheelRL.002','WheelRL','WheelRL.001','WheelRL.003')]
i=next(i for i,c in enumerate(ejes) if c[0]<0 and c[2]>0);q=[m for m in W if m['mat']=='Rubber'][i]['nombre']
for m in W:
    if m['nombre']==q:
        X,N,U,I=pasa(m,A@m['M']);rueda.append(Malla(X-ejes[i],N,U*0,I,GOMA if m['mat']=='Rubber' else LLANTA))
ejes=[tuple(e) for e in sorted(ejes,key=lambda p:(p[2]>0,p[0]>0))];print('furgoneta ejes',np.round(ejes,2).tolist())
c=une(P);b=arbol(une([c,vidrio]));E=[Vector(d) for d in esfera(160)]
for i in range(len(c.P)):
    n=Vector(c.N[i]);o=Vector(c.P[i])+n*.012;s=t=0
    for d in E:
        k=d.dot(n)
        if k<=.05:continue
        t+=k;h=b.ray_cast(o,d,1.6)
        s+=k*(min(1,h[3]/1.6)**.7 if h[0] else (.45 if d.y<0 else 1))
    c.L[i]=s/max(t,1e-6)
pl=placas(c,([.34,.4,.46,.52,.58],[.5,.6,.7,.8,.9]))
for p in pl:p.U=casilla(p.U,PLACAS)
rueda=une([aligera(r,k) for r,k in zip(rueda,(300,340))])
niveles('furgoneta',une([c]+pl),vidrio,rueda,ejes,(2400,190,420))
