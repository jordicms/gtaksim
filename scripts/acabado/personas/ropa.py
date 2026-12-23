"""Patrones de ropa: se cortan sobre el cuerpo y se dejan caer con la tela de Blender."""
import bpy,bmesh
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from cuerpo import *

def objeto(nombre,p,caras):
    m=bpy.data.meshes.new(nombre);m.from_pydata([tuple(map(float,q)) for q in p],[],[tuple(c) for c in caras]);m.update()
    o=bpy.data.objects.new(nombre,m);bpy.context.scene.collection.objects.link(o);return o
def datos(m):
    p=np.empty(len(m.vertices)*3);m.vertices.foreach_get('co',p)
    return p.reshape(-1,3),[tuple(f.vertices) for f in m.polygons]
def recorta(p,caras,g):
    """Quita lo que tenga g>0 y deja el borde justo en g=0."""
    p=[tuple(q) for q in p];v=list(g(np.array(p)));out=[];corte={}
    def medio(a,b):
        k=(min(a,b),max(a,b))
        if k not in corte:
            t=v[a]/(v[a]-v[b]);t=min(.98,max(.02,t));q=tuple(p[a][i]+(p[b][i]-p[a][i])*t for i in range(3));corte[k]=len(p);p.append(q);v.append(0.)
        return corte[k]
    for c in caras:
        s=[v[i]>0 for i in c]
        if all(s):continue
        if not any(s):out.append(c);continue
        n=[]
        for a,b in zip(c,c[1:]+c[:1]):
            if v[a]<=0:n.append(a)
            if (v[a]>0)!=(v[b]>0) and v[a]!=0 and v[b]!=0:n.append(medio(a,b))
        if len(n)>2:out.append(tuple(n))
    us=sorted({i for c in out for i in c});r={a:i for i,a in enumerate(us)}
    return np.array([p[i] for i in us]),[tuple(r[i] for i in c) for c in out]
def limpia(o,d=.0025):
    b=bmesh.new();b.from_mesh(o.data);bmesh.ops.remove_doubles(b,verts=b.verts,dist=d)
    bmesh.ops.dissolve_degenerate(b,edges=b.edges,dist=1e-5)
    # solo la pieza más grande
    b.verts.ensure_lookup_table();vis=set();mejor=[]
    for v in b.verts:
        if v in vis:continue
        pila=[v];g=[];vis.add(v)
        while pila:
            a=pila.pop();g.append(a)
            for e in a.link_edges:
                w=e.other_vert(a)
                if w not in vis:vis.add(w);pila.append(w)
        if len(g)>len(mejor):mejor=g
    k=set(mejor);bmesh.ops.delete(b,geom=[v for v in b.verts if v not in k],context='VERTS')
    b.to_mesh(o.data);b.free();return o
def tela(o,cuerpo,fijo,cuadros=45,holgura=.03,rigidez=8.,masa=.25,flexion=.4,aire=1.):
    """Deja caer la prenda. fijo(p) da 0..1 para lo cosido a la cintura o al cuello."""
    s=bpy.context.scene;s.gravity=(0,-9.81,0);s.frame_start=1;s.frame_end=cuadros
    p,_=datos(o.data);w=fijo(p);g=o.vertex_groups.new(name='fijo')
    for i in np.nonzero(w>.01)[0]:g.add([int(i)],float(w[i]),'REPLACE')
    c=o.modifiers.new('tela','CLOTH');t=c.settings
    t.quality=6;t.mass=masa;t.tension_stiffness=t.compression_stiffness=rigidez;t.shear_stiffness=rigidez*.5;t.bending_stiffness=flexion
    t.tension_damping=t.compression_damping=6;t.air_damping=aire;t.shrink_min=-holgura;t.vertex_group_mass='fijo'
    c.collision_settings.collision_quality=3;c.collision_settings.distance_min=.004
    c.point_cache.frame_start=1;c.point_cache.frame_end=cuadros
    for f in range(1,cuadros+1):s.frame_set(f)
    e=o.evaluated_get(bpy.context.evaluated_depsgraph_get());q=np.empty(len(e.data.vertices)*3);e.data.vertices.foreach_get('co',q)
    o.modifiers.clear();o.data.vertices.foreach_set('co',q);o.data.update();s.frame_set(1)
    return o
def choque(o):
    o.modifiers.new('c','COLLISION');o.collision.thickness_outer=.004;o.collision.cloth_friction=12;return o

rampa=lambda a,b,x:np.clip((x-a)/(b-a),0,1)**2*(3-2*np.clip((x-a)/(b-a),0,1))
def faldon(P,curva,k,n=2.3):
    """Volumen vertical con medio ancho, delante, detrás y centro según la altura."""
    Q=P/k;y=Q[:,1];w,f,b,cz=curva(y);z=Q[:,2]-cz
    r=((np.abs(Q[:,0])/w)**n+(np.abs(z)/np.where(z<0,f,b))**n)**(1/n);rad=np.hypot(Q[:,0],z)
    d=np.where(r<.25,-.75*f,rad*(1-1/np.maximum(r,.25)));return smax(d,np.maximum(curva.u[0]-y,y-curva.u[-1]),.01)*k
def aloja(c,P,d,aire):
    """La prenda nunca queda por dentro del cuerpo."""
    return np.minimum(d,c.todo(P,mano=False)-aire)
def arriba(c,torso,manga,aire=.007,union=.05,n=2.3):
    """torso: Curva por altura. manga: Curva a lo largo del brazo entero (0 hombro, 1 codo, 2 muñeca) o None."""
    def f(P):
        d=faldon(P,torso,c.k,n);cuerpo=c.tronco(P)
        for l in 'ID':
            b=smin(c.brazo(P,l),c.ante(P,l),.02);cuerpo=smin(cuerpo,b,.035)
            if manga is not None:d=smin(d,tubo(P,c,l,manga),union)
        return np.minimum(d,cuerpo-aire)
    return f
def tubo(P,c,l,curva,extra=0.):
    """Manga que sigue brazo y antebrazo."""
    j=c.j;a,b,m=j['brazo'+l],j['ante'+l],j['mano'+l];r=None
    for (p,q,t0) in ((a,b,0.),(b,m,1.)):
        d=q-p;t=(P-p)@d/(d@d);t=np.clip(t,-.25 if t0==0 else 0,1 if t0==0 else 1.3)
        rr=curva(t+t0)[0]*c.k*(1+.3*c.masa);e=norm(P-p-t[:,None]*d)-rr;r=e if r is None else smin(r,e,.03)
    return r-extra
def pernera(P,c,l,curva):
    """Pernera: 0 cadera, 1 rodilla, 2 tobillo."""
    j=c.j;a,b,m=j['muslo'+l],j['pierna'+l],j['pie'+l];r=None
    for (p,q,t0) in ((a,b,0.),(b,m,1.)):
        d=q-p;t=(P-p)@d/(d@d);t=np.clip(t,-.05 if t0==0 else 0,1 if t0==0 else 1.25)
        rr=curva(t+t0)[0]*c.k*(1+.25*c.masa);e=norm(P-p-t[:,None]*d)-rr;r=e if r is None else smin(r,e,.03)
    return r
def abajo(c,cadera,curva,aire=.006,union=.03):
    def f(P):
        d=faldon(P,cadera,c.k)
        for l in 'ID':d=smin(d,pernera(P,c,l,curva),union)
        cuerpo=c.tronco(P)
        for l in 'ID':cuerpo=smin(cuerpo,smin(c.muslo(P,l),c.pierna(P,l),.03),.045)
        return np.minimum(d,cuerpo-aire)
    return f
def largo(P,c,l,parte='brazo'):
    """Posición a lo largo del miembro: 0 raíz, 1 codo o rodilla, 2 muñeca o tobillo."""
    n=('brazo','ante','mano') if parte=='brazo' else ('muslo','pierna','pie')
    a,b,m=[c.j[x+l] for x in n];u=unit(b-a);v=unit(m-b)
    t=(P-a)@u/np.linalg.norm(b-a);s=(P-b)@v/np.linalg.norm(m-b)
    return np.where(s>0,1+s,np.minimum(t,1))
