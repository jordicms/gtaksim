"""Volúmenes suaves para esculpir personas. Solo numpy y lo que trae Blender."""
import numpy as np
import openvdb

V=lambda *a:np.array(a,float)
def norm(p):return np.sqrt((p*p).sum(-1))
def unit(v):
    v=np.asarray(v,float);return v/np.linalg.norm(v)
def smin(a,b,k):
    h=np.clip(.5+.5*(b-a)/k,0,1);return b+(a-b)*h-k*h*(1-h)
def smax(a,b,k):return -smin(-a,-b,k)
def capsula(P,a,b,ra,rb=None):
    a=np.asarray(a,float);d=np.asarray(b,float)-a;rb=ra if rb is None else rb
    t=np.clip((P-a)@d/(d@d),0,1)
    return norm(P-a-t[:,None]*d)-(ra+(rb-ra)*t)
def elipse(P,c,r,R=None):
    q=P-np.asarray(c,float);r=np.asarray(r,float)
    if R is not None:q=q@R
    k0=norm(q/r);k1=norm(q/(r*r))
    return k0*(k0-1)/np.maximum(k1,1e-6)
def caja(P,c,r,redondo,R=None):
    q=P-np.asarray(c,float)
    if R is not None:q=q@R
    q=np.abs(q)-(np.asarray(r,float)-redondo)
    return norm(np.maximum(q,0))+np.minimum(q.max(-1),0)-redondo
def giro(x=0,y=0,z=0):
    cx,sx,cy,sy,cz,sz=np.cos(x),np.sin(x),np.cos(y),np.sin(y),np.cos(z),np.sin(z)
    X=np.array([[1,0,0],[0,cx,-sx],[0,sx,cx]]);Y=np.array([[cy,0,sy],[0,1,0],[-sy,0,cy]]);Z=np.array([[cz,-sz,0],[sz,cz,0],[0,0,1]])
    return Z@Y@X
class Curva:
    """Interpolación monótona por columnas: sin rebotes entre medidas."""
    def __init__(s,filas):
        f=np.array(filas,float);f=f[np.argsort(f[:,0])];x,y=f[:,0],f[:,1:]
        h=np.diff(x)[:,None];d=np.diff(y,axis=0)/h;m=np.zeros_like(y);m[0],m[-1]=d[0],d[-1]
        for i in range(1,len(x)-1):
            a,b=d[i-1],d[i];w1=2*h[i]+h[i-1];w2=h[i]+2*h[i-1]
            with np.errstate(divide='ignore',invalid='ignore'):m[i]=np.where(a*b>0,(w1+w2)/(w1/a+w2/b),0)
        u=np.linspace(x[0],x[-1],600);i=np.clip(np.searchsorted(x,u,'right')-1,0,len(x)-2)
        t=((u-x[i])/h[i,0])[:,None];H=h[i]
        s.u=u;s.v=(2*t**3-3*t**2+1)*y[i]+(t**3-2*t**2+t)*H*m[i]+(-2*t**3+3*t**2)*y[i+1]+(t**3-t**2)*H*m[i+1]
    def __call__(s,t):return [np.interp(t,s.u,s.v[:,j]) for j in range(s.v.shape[1])]
def torno(P,a,b,frente,curva,n=2.,tapa=.012,extra=0.):
    """Miembro de a hasta b con radios [fuera, dentro, delante, detrás] a lo largo."""
    a=np.asarray(a,float);d=np.asarray(b,float)-a;l=np.linalg.norm(d);y=d/l
    f=np.asarray(frente,float);f=unit(f-y*(f@y));x=np.cross(y,f)
    q=P-a;t=q@y/l;u=q@x;v=q@f
    r1,r2,r3,r4=[r+extra for r in curva(t)]
    qu=np.abs(u)/np.where(u>0,r1,r2);qv=np.abs(v)/np.where(v>0,r3,r4)
    r=(qu**n+qv**n)**(1/n);rad=np.hypot(u,v)
    lado=rad*(1-1/np.maximum(r,.25))
    lado=np.where(r<.25,-.75*np.minimum(r1,r3),lado)
    t0,t1=curva.u[0],curva.u[-1]
    return smax(lado,np.maximum((t0-t)*l,(t-t1)*l),tapa)

def malla(f,lo,hi,h,B=10,iso=0.):
    """Triangula f=iso evaluando solo cerca de la superficie."""
    lo=np.asarray(lo,float);n=np.ceil((np.asarray(hi,float)-lo)/h/B).astype(int)*B
    out=np.full(n,1.,np.float32);nb=n//B
    I=np.stack(np.meshgrid(*[np.arange(k) for k in nb],indexing='ij'),-1).reshape(-1,3)
    d=evalua(f,lo+(I*B+B/2)*h)-iso
    cerca=np.abs(d)<h*B*1.9
    for i in I[(~cerca)&(d<0)]:
        s=i*B;out[s[0]:s[0]+B,s[1]:s[1]+B,s[2]:s[2]+B]=-1
    act=I[cerca];g=np.stack(np.meshgrid(*[np.arange(B)]*3,indexing='ij'),-1).reshape(-1,3)
    for k in range(0,len(act),600):
        a=act[k:k+600]*B;p=lo+(a[:,None]+g[None]).reshape(-1,3)*h
        v=(evalua(f,p)-iso).reshape(-1,B,B,B)
        for s,w in zip(a,v):out[s[0]:s[0]+B,s[1]:s[1]+B,s[2]:s[2]+B]=w
    grid=openvdb.FloatGrid(1.);grid.copyFromArray(np.clip(out,-1,1).astype(np.float64))
    p,tri,q=grid.convertToPolygons(isovalue=0.,adaptivity=0.)
    p=lo+p*h
    for _ in range(3):p=proyecta(f,p,iso,h)
    caras=[tuple(int(i) for i in c) for c in q]+[tuple(int(i) for i in c) for c in tri]
    # hacia fuera: el volumen con signo tiene que ser positivo
    t=np.array([c[:3] for c in caras[::7]]);v=np.einsum('ij,ij->i',np.cross(p[t[:,1]]-p[t[:,0]],p[t[:,2]]-p[t[:,0]]),grad(f,p[t[:,0]])).sum()
    return p,caras if v>0 else [c[::-1] for c in caras]
def evalua(f,P):return np.concatenate([f(P[i:i+400000]) for i in range(0,len(P),400000)]) if len(P) else np.zeros(0)
def grad(f,P,e=.0015):
    k=np.array([[1,-1,-1],[-1,-1,1],[-1,1,-1],[1,1,1]],float)
    g=sum(evalua(f,P+e*d)[:,None]*d for d in k)/(4*e)
    return g
def proyecta(f,P,iso=0.,tope=.01):
    g=grad(f,P);d=evalua(f,P)-iso
    s=-(d/np.maximum((g*g).sum(-1),.05))[:,None]*g
    l=norm(s)[:,None];return P+s*np.minimum(1,tope/np.maximum(l,1e-9))
