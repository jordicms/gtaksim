"""Fabrica las piezas: esculpe, viste, reduce a tres niveles, y calcula piel, sombra propia y bordes.
  Blender -b --factory-startup --python scripts/acabado/personas/taller.py -- carpeta pieza [pieza…]"""
import sys,os,math,time
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ropa import *
from cabeza import cabeza,cuello
import pelo,calzado

PIEL,PELO,TELA,TELA2,BAJO,CUERO,SUELA,COMPLE,DURO,CASCO=range(10)
CARA=1.535           # altura del mentón, sin escala
def origen(c):return V(0,CARA,-.012)*c.k

# ---------- reparto entre huesos ----------
def pesos(c,P,modo):
    n=len(P);W=np.zeros((n,19));j=c.j;k=c.k;y=P[:,1]/k;r=rampa
    if modo=='cabeza' or modo=='pelo':
        o=(P-origen(c))/k
        if modo=='pelo':
            a=r(-.02,-.13,o[:,1])*.75;W[:,4]=1-a;W[:,2]=a*.7;W[:,3]=a*.3;return W
        if modo=='gorro':W[:,4]=1;return W
    if modo=='gorro':W[:,4]=1;return W
    if modo=='mochila':W[:,2]=.8+0*y;W[:,1]=.2;return W
    e1,e2,e3,e4=r(.99,1.11,y),r(1.13,1.29,y),r(1.43,1.53,y),r(1.525,1.60,y)
    if modo!='cabeza':e4=e4*0
    W[:,0]=1-e1;W[:,1]=e1*(1-e2);W[:,2]=e2*(1-e3);W[:,3]=e3*(1-e4);W[:,4]=e4
    if modo=='cabeza':
        # la cara y el cráneo no se doblan con el cuello
        o=(P-origen(c))/k;q=np.maximum(e4,r(-.004,.012,o[:,1]-.45*(o[:,2]+.02)));W*=(1-q)[:,None];W[:,4]+=q;return W
    tr=c.tronco(P)
    for i,l in ((5,'I'),(8,'D')):
        s=1 if l=='D' else -1;a,b,m=j['brazo'+l],j['ante'+l],j['mano'+l];u,v=unit(b-a),unit(m-b)
        t=np.clip((P-a)@u,0,1);da=norm(P-a-t[:,None]*u)-.05*k
        z=r(-.03,.03,tr-da)*r(-.035,.06,(P-a)@u)*(P[:,0]*s>0)*r(.17,.09,da)
        el=r(-.034,.034,(P-b)@unit(u+v));mu=r(-.016,.022,(P-m)@v)
        W*=(1-z)[:,None];W[:,i]+=z*(1-el);W[:,i+1]+=z*el*(1-mu);W[:,i+2]+=z*el*mu
    if modo in ('bajo','falda','arriba','cuerpo'):
        ancho=.11 if modo=='falda' else .022
        dd=r(-ancho,ancho,P[:,0]);fuerza=.88 if modo=='arriba' else 1
        for i,l,q in ((11,'I',1-dd),(15,'D',dd)):
            a,b,m=j['muslo'+l],j['pierna'+l],j['pie'+l];u,v=unit(b-a),unit(m-b)
            brazo=W[:,5:11].sum(1)
            z=r(-.055,.11,(P-a)@u)*q*fuerza*(1-brazo)*(y<1.1)
            ro=r(-.045,.045,(P-b)@unit(u+v));to=r(-.022,.03,(P-m)@v)
            pu=r(-.062,-.105,(P[:,2]-m[2])/k)*to
            for h in range(5):W[:,h]*=1-z
            otros=[g for g in ((11,12,13,14) if i==15 else ())]
            W[:,i]+=z*(1-ro);W[:,i+1]+=z*ro*(1-to);W[:,i+2]+=z*ro*to*(1-pu);W[:,i+3]+=z*ro*to*pu
        # el reparto por columnas ya descontó ambos lados
        W/=np.maximum(W.sum(1),1e-6)[:,None]
    return W
def cuatro(W):
    i=np.argsort(-W,1)[:,:4];w=np.take_along_axis(W,i,1);w[w<.02]=0;w/=w.sum(1)[:,None];return i,w

# ---------- piezas ----------
def parte(p,q,mat,modo,n,peso=1.,bordes=True):return dict(p=np.asarray(p,float),q=q,mat=mat,modo=modo,n=n,bordes=bordes)
def de(o,mat,modo,n,**k):return parte(*datos(o.data),mat,modo,n,**k)
def reduce_(p,q,n,cuida=None):
    o=objeto('r',p,q);b=bmesh.new();b.from_mesh(o.data);bmesh.ops.triangulate(b,faces=b.faces);b.to_mesh(o.data);b.free()
    t=len(o.data.polygons)
    if t>n:
        m=o.modifiers.new('d','DECIMATE');m.ratio=n/t;m.use_collapse_triangulate=True
        if cuida is not None:
            g=o.vertex_groups.new(name='c')
            for i,w in enumerate(cuida(np.asarray(p))):g.add([i],float(w),'REPLACE')
            m.vertex_group='c';m.vertex_group_factor=1.
        e=o.evaluated_get(bpy.context.evaluated_depsgraph_get());me=e.to_mesh();pp,qq=datos(me);e.to_mesh_clear()
    else:pp,qq=datos(o.data)
    bpy.data.objects.remove(o);return pp,qq
def rayos(n=40):
    i=np.arange(n)+.5;z=np.sqrt(1-i/n);r=np.sqrt(i/n);a=i*2.39996;return np.stack([r*np.cos(a),r*np.sin(a),z],1)
def termina(c,nombre,partes,carpeta,cuida=None,niveles=(1,.27,.075)):
    """Reduce, y toma de la malla fina la normal y la luz que llega a cada punto."""
    finas=[]
    for a in partes:
        P,Q=a['p'],a['q'];N=np.zeros_like(P);t=np.array([x[:3] for x in Q])
        f=np.cross(P[t[:,1]]-P[t[:,0]],P[t[:,2]]-P[t[:,0]])
        for i in range(3):np.add.at(N,t[:,i],f)
        a['N']=N/np.maximum(norm(N)[:,None],1e-12);a['bvh']=BVHTree.FromPolygons([tuple(x) for x in P],Q)
        cuenta={}
        for x in Q:
            for u,v in zip(x,x[1:]+x[:1]):h=(min(u,v),max(u,v));cuenta[h]=cuenta.get(h,0)+1
        e=np.array(sorted({i for h,v in cuenta.items() if v==1 for i in h}),int);a['orilla']=P[e] if len(e) and a['bordes'] else None
    # sombra propia contra todas las partes
    ofs=0;ps=[];qs=[]
    for a in partes:
        pp,qq=reduce_(a['p'],a['q'],6000);ps+= [tuple(x) for x in pp];qs+=[tuple(i+ofs for i in x) for x in qq];ofs+=len(pp)
    todo=BVHTree.FromPolygons(ps,qs);R=rayos();sal={}
    for nivel,fr in enumerate(niveles):
        pos=[];nor=[];ex=[];ii=[];ww=[];tri=[];ofs=0
        for a in partes:
            n=max(8,int(a['n']*fr));P,Q=reduce_(a['p'],a['q'],n,cuida if nivel<2 else None)
            N=np.zeros_like(P);ao=np.zeros(len(P))
            for i,x in enumerate(P):
                h,fn,f,d=a['bvh'].find_nearest(Vector(x))
                v=list(a['q'][f]);w=1/(norm(a['p'][v]-x)+1e-5);m=unit((a['N'][v]*w[:,None]).sum(0));N[i]=m
                t=unit(np.cross(m,(0,1,0) if abs(m[1])<.9 else (1,0,0)));s=np.cross(m,t);D=R@np.stack([t,s,m]);o=Vector(x+m*.004);l=0
                for r in D:
                    g=todo.ray_cast(o,Vector(r),.22);l+=1 if g[0] is None else min(1,g[3]/.22)*.9
                ao[i]=l/len(R)
            if a['orilla'] is not None:
                bo=np.array([norm(a['orilla']-x).min() for x in P])
            else:bo=np.full(len(P),1.)
            # si la media de normales mira al revés que la cara, manda la cara
            T_=np.array([x[:3] for x in Q])
            i,w=cuatro(pesos(c,P,a['modo']))
            pos.append(P);nor.append(N);ex.append(np.stack([np.full(len(P),a['mat']),np.clip(ao*255,0,255),np.clip(bo/.05*255,0,255)],1));ii.append(i);ww.append(w);tri.append(T_+ofs);ofs+=len(P)
        for k,v in dict(pos=pos,nor=nor,ex=ex,ii=ii,ww=ww,tri=tri).items():sal[f'{k}{nivel}']=np.concatenate(v)
    np.savez_compressed(os.path.join(carpeta,nombre+'.npz'),mujer=c.mujer,**sal)
    print(nombre,[len(sal[f'tri{i}']) for i in range(len(niveles))],flush=True)

# ---------- cuerpo bajo la ropa ----------
def maniqui(c,cadera=.024,h=.0125):
    f=lambda P:smin(np.minimum(c.todo(P,mano=False),c.tronco(P)-cadera*rampa(1.07,1.0,P[:,1]/c.k)),cuello(P,origen(c),c.k,c.mujer,c.j),.03)
    return choque(objeto('maniqui',*malla(f,(-.72,-.02,-.24),(.72,1.66,.27),h)))
def piel_brazos(c,desde,cierre=(.32,.42,.28),lados='ID',h=.0045,R=None,hasta=None,**o):
    out=[]
    for l in lados:
        s=1 if l=='D' else -1;j=c.j;mk=c.k*(.98 if c.mujer else 1.06)
        f=lambda P:smin(smin(c.brazo(P,l),c.ante(P,l),.022),manoSuelta(P,j,l,mk,R=None if R is None else R[l],cierre=cierre,**o),.010)
        a=np.minimum(np.minimum(j['brazo'+l],j['fin'+l]),j['mano'+l])-.10;b=np.maximum(np.maximum(j['brazo'+l],j['fin'+l]),j['mano'+l])+.10
        p,q=malla(f,a,b,h);p,q=recorta(p,q,lambda P:desde-largo(P,c,l));out.append((p,q))
    return out
ESCOTE=lambda c:lambda P:norm((P/c.k-V(0,1.475,.0))/V(.118,.085,.135))-1
def piel_torso(c,desde,h=.008):
    """Hombros y espalda para prendas abiertas."""
    f=lambda P:smin(smin(c.tronco(P),smin(c.brazo(P,'I'),c.ante(P,'I'),.022),.035),smin(c.brazo(P,'D'),c.ante(P,'D'),.022),.035)
    p,q=malla(f,(-.36,1.1,-.24),(.36,1.6,.24),h);p,q=recorta(p,q,lambda P:-ESCOTE(c)(P)-.05);p,q=recorta(p,q,lambda P:desde*c.k-P[:,1])
    for l in 'ID':p,q=recorta(p,q,lambda P,l=l:np.where(P[:,0]*(1 if l=='D' else -1)>.12,largo(P,c,l)-.47,-1))
    return p,q
def ejeBrazo(P,c,l):
    a,b,m=[c.j[n+l] for n in ('brazo','ante','mano')];r=[]
    for p,q in ((a,b),(b,m)):
        d=q-p;t=np.clip((P-p)@d/(d@d),0,None if q is m else 1);r.append(norm(P-p-t[:,None]*d))
    return np.minimum(*r)
def camisola(c,torso,manga,bajo,fin,cuello_,holgura=.03,cuadros=40,rigidez=8.,flexion=.4,h=.0105,ancho_cuello=.115,union=.05,colisor=None,fijo=None,aire=.007):
    f=arriba(c,torso,manga,aire,union);k=c.k;x=.36 if manga is None else .66
    p,q=malla(f,(-x,bajo*k-.06,-.30),(x,1.6*k,.32),h)
    p,q=recorta(p,q,lambda P:bajo*k-P[:,1]);p,q=recorta(p,q,cuello_)
    if manga is not None:
        for l in 'ID':p,q=recorta(p,q,lambda P,l=l:np.where((ejeBrazo(P,c,l)<.092*k)&(P[:,0]*(1 if l=='D' else -1)>.165*k),largo(P,c,l)-fin,-1))
    o=limpia(objeto('prenda',p,q))
    return orla(tela(o,colisor,fijo or (lambda P:.9*rampa(1.43*k,1.465*k,P[:,1])*(np.abs(P[:,0])<.1)),cuadros,holgura,rigidez,.25,flexion),12 if manga is LARGA_M or bajo<.6 else 40)
def redondo(c,delante,detras,ancho):
    """Escote ovalado alrededor del cuello, inclinado hacia delante."""
    def g(P):
        Q=P/c.k;y0=1.505+.42*(Q[:,2]-.02);z=(Q[:,2]-.012)/np.where(Q[:,2]<.012,delante,detras);x=Q[:,0]/ancho
        return np.where(Q[:,1]>1.30,(1-np.sqrt(x*x+z*z))*.06,-1)
    return g
def solapa(c,alto=.034,abre=.014,h=.0029):
    """Cuello de polo o de camisa, vuelto."""
    j=c.j;k=c.k
    def f(P):
        Q=P/k;y0=1.487+.33*(Q[:,2]-.02);u=(y0+.012-Q[:,1])/alto
        cu=np.minimum(cuello(P,origen(c),k,c.mujer,j),c.tronco(P))/k;e=.0125+.013*np.clip(u,0,1)
        d=np.abs(cu-e)-.0030;d=smax(d,np.maximum(Q[:,1]-(y0+.014),(y0+.014-alto-(.016-.75*np.clip(np.abs(Q[:,0])-.052,0,.05))*rampa(.02,.06,-Q[:,2])-Q[:,1])),.004)
        return smax(d,-(np.abs(Q[:,0])-(abre+1.05*np.clip(y0+.010-Q[:,1],0,1)))*(Q[:,2]<0)-1*(Q[:,2]>=0),.002)*k
    return malla(f,V(-.13,1.40,-.13)*k,V(.13,1.55,.15)*k,h)
def capucha(c):
    k=c.k
    def f(P):
        Q=(P/k-V(0,1.468,.045))@giro(.5);r=np.hypot(Q[:,0]/1.12,Q[:,2]);d=np.hypot(r-.078,(Q[:,1]+.004*np.cos(np.arctan2(Q[:,2],Q[:,0])*3))*.9)-(.021+.017*rampa(-.02,.09,Q[:,2]))
        d=d-.003*np.sin(np.arctan2(Q[:,2],Q[:,0])*9+Q[:,1]*60);return np.maximum(d*k,-(np.minimum(cuello(P,origen(c),k,c.mujer,c.j),c.tronco(P))-.004))
    return malla(f,V(-.18,1.36,-.14)*k,V(.18,1.58,.20)*k,.006)
def calza(c,tipo,h=.0045):
    out=[]
    for l in 'ID':
        s=1 if l=='D' else -1;a=c.j['pie'+l].copy();a[1]=0;k=c.k*(.97 if c.mujer else 1.03);A=.10*s
        R=giro(0,-A,0);loc=lambda P:((P-a)@R)/k*V(s,1,1)
        if tipo=='sandalia':
            fp=lambda P:pie(P,c.j,l,c.k)/k
            g=[lambda P:calzado.sandalia(loc(P),fp(P))[0]*k,lambda P:calzado.sandalia(loc(P),fp(P))[1]*k];hs=(h,.0035)
        else:
            z=getattr(calzado,tipo);g=[lambda P:z(loc(P))[0]*k,lambda P:z(loc(P))[1]*k];hs=(h,h)
        for i,(f,hh) in enumerate(zip(g,hs)):
            p,q=malla(f,a+V(-.085,-.012,-.215),a+V(.085,.13,.095),hh)
            if len(p):out.append((i,p,q))
    return out
def piernas(c,desde,pies,h=.008):
    """desde: posición a lo largo de la pierna donde empieza la piel; None si no se ve."""
    out=[]
    for l in 'ID':
        f=lambda P:smin(smin(c.muslo(P,l),c.pierna(P,l),.03),pie(P,c.j,l,c.k),.012) if pies else smin(c.muslo(P,l),c.pierna(P,l),.03)
        a=c.j['pierna'+l];p,q=malla(f,V(a[0]-.13,-.01,-.20),V(a[0]+.13,.98,.16),h)
        p,q=recorta(p,q,lambda P:desde-largo(P,c,l,'pierna'))
        if not pies:p,q=recorta(p,q,lambda P:.062*c.k-P[:,1])
        out.append((p,q))
    return out
def orla(o,vueltas=40):
    """Alisa los bordes: la tela los deja en zigzag."""
    p,q=datos(o.data);n={}
    for c in q:
        for a,b in zip(c,c[1:]+c[:1]):h=(min(a,b),max(a,b));n[h]=n.get(h,0)+1
    e=np.array([h for h,v in n.items() if v==1]);g=np.bincount(e.ravel(),minlength=len(p))[:,None];b=np.unique(e)
    # y un par de filas hacia dentro acompañan al borde
    e2=np.array(list(n));w=np.zeros(len(p));w[b]=1
    for _ in range(3):
        m=np.zeros(len(p));np.maximum.at(m,e2[:,0],w[e2[:,1]]*.62);np.maximum.at(m,e2[:,1],w[e2[:,0]]*.62);w=np.maximum(w,m)
    w[b]=0;g2=np.bincount(e2.ravel(),minlength=len(p))[:,None]
    for i in range(vueltas):
        m=np.zeros_like(p);np.add.at(m,e[:,0],p[e[:,1]]);np.add.at(m,e[:,1],p[e[:,0]]);r=p.copy();r[b]+=((m/np.maximum(g,1))-p)[b]*.6
        if i%4==0:m=np.zeros_like(p);np.add.at(m,e2[:,0],p[e2[:,1]]);np.add.at(m,e2[:,1],p[e2[:,0]]);r+=(m/g2-p)*w[:,None]*.7
        p=r
    o.data.vertices.foreach_set('co',p.ravel());o.data.update();return o
def plancha(o,k,vueltas=160):
    """Quita los pliegues que la tela amontona en la entrepierna."""
    p,q=datos(o.data);w=rampa(.150,.085,np.abs(p[:,0]/k))*rampa(.70,.76,p[:,1]/k)*rampa(.975,.91,p[:,1]/k)*.8
    e=np.array(sorted({(min(a,b),max(a,b)) for c in q for a,b in zip(c,c[1:]+c[:1])}));n=np.bincount(e.ravel(),minlength=len(p))[:,None]
    for _ in range(vueltas):
        m=np.zeros_like(p);np.add.at(m,e[:,0],p[e[:,1]]);np.add.at(m,e[:,1],p[e[:,0]]);p=p+(m/n-p)*w[:,None]
    o.data.vertices.foreach_set('co',p.ravel());o.data.update();return o
def talle(o,c,vueltas=260):
    """Deshace el rollo que la camiseta ceñida forma sobre la cadera, sin mover el bajo."""
    k=c.k;p,q=datos(o.data);n={}
    for a in q:
        for u,v in zip(a,a[1:]+a[:1]):h=(min(u,v),max(u,v));n[h]=n.get(h,0)+1
    e=np.array(list(n));g=np.bincount(e.ravel(),minlength=len(p))[:,None];w=rampa(1.10,1.02,p[:,1]/k)*.85;w[np.unique(np.array([h for h,v in n.items() if v==1]))]=0
    for _ in range(vueltas):
        m=np.zeros_like(p);np.add.at(m,e[:,0],p[e[:,1]]);np.add.at(m,e[:,1],p[e[:,0]]);p=p+(m/g-p)*w[:,None]
        d=np.clip(.013-c.tronco(p),0,.02)*(p[:,1]<1.12*k);r=p*V(1,0,1);p=p+r/np.maximum(norm(r)[:,None],1e-6)*d[:,None]
    o.data.vertices.foreach_set('co',p.ravel());o.data.update();return o
def pantalon(c,cadera,curva,fin,cintura=1.005,holgura=.03,cuadros=40,rigidez=15,flexion=1.5,union=.022,colisor=None):
    k=c.k;g=abajo(c,cadera,curva,union=union);p,q=malla(g,(-.34,-.02,-.24),(.34,1.13*k,.27),.0105)
    p,q=recorta(p,q,lambda P:P[:,1]-cintura*k);p,q=recorta(p,q,fin)
    o=limpia(objeto('pantalon',p,q));return orla(plancha(tela(o,colisor,lambda P:rampa((cintura-.06)*k,(cintura-.03)*k,P[:,1]),cuadros,holgura,rigidez,.4,flexion),k),30)
def cinturon(c,y=.985,alto=.017):
    k=c.k;f=lambda P:smax(np.abs(c.tronco(P)-.0125)-.0028,np.abs(P[:,1]/k-y)-alto,.002);return malla(f,(-.24,(y-.04)*k,-.2),(.24,(y+.04)*k,.22),.005)

# ---------- patrones ----------
TORSO_H=Curva([[.78,.186,.122,.136,.0],[.95,.180,.122,.132,.0],[1.10,.174,.124,.116,.002],[1.25,.177,.132,.117,.006],[1.36,.176,.120,.121,.008],[1.43,.155,.096,.112,.012],[1.48,.10,.072,.085,.018],[1.54,.07,.066,.07,.018]])
TORSO_HL=Curva([[.76,.196,.134,.148,.0],[.95,.196,.138,.146,.0],[1.10,.192,.138,.132,.002],[1.25,.190,.140,.128,.006],[1.36,.184,.126,.128,.008],[1.43,.160,.100,.116,.012],[1.48,.104,.076,.089,.018],[1.54,.074,.07,.074,.018]])
TORSO_M=Curva([[.80,.183,.108,.128,.0],[.92,.180,.112,.126,.0],[1.04,.154,.110,.098,.0],[1.14,.142,.108,.086,.003],[1.26,.150,.132,.098,.006],[1.36,.152,.102,.106,.008],[1.43,.130,.080,.094,.012],[1.48,.084,.060,.07,.018],[1.54,.058,.055,.058,.018]])
TORSO_ML=Curva([[.78,.196,.128,.146,.0],[.95,.190,.130,.140,.0],[1.08,.176,.130,.118,.0],[1.20,.168,.142,.110,.004],[1.30,.162,.136,.110,.006],[1.37,.156,.106,.108,.008],[1.43,.134,.084,.096,.012],[1.48,.088,.064,.074,.018],[1.54,.06,.057,.06,.018]])
VESTIDO=Curva([[.40,.275,.215,.225,.0],[.60,.240,.180,.195,.0],[.80,.206,.142,.158,.0],[.95,.180,.118,.130,.0],[1.06,.148,.108,.094,.0],[1.14,.142,.108,.086,.003],[1.26,.150,.132,.098,.006],[1.36,.152,.102,.106,.008],[1.43,.130,.080,.094,.012],[1.48,.084,.060,.07,.018],[1.54,.058,.055,.058,.018]])
CORTA=Curva([[-.25,.055],[0,.062],[.3,.064],[.7,.068],[1,.067],[2.3,.06]]);CORTA_M=Curva([[-.25,.048],[0,.055],[.3,.055],[.7,.056],[1,.055],[2.3,.05]])
LARGA=Curva([[-.25,.058],[0,.066],[.4,.062],[1,.055],[1.5,.048],[2,.040],[2.4,.038]]);LARGA_M=Curva([[-.25,.05],[0,.057],[.4,.054],[1,.050],[1.5,.048],[2,.044],[2.4,.044]])
CADERA_H=Curva([[.78,.168,.10,.113,0],[.88,.176,.110,.125,0],[.96,.174,.112,.118,0],[1.03,.163,.112,.102,0],[1.08,.158,.112,.10,0]])
CADERA_M=Curva([[.78,.172,.096,.118,0],[.87,.182,.104,.126,0],[.95,.180,.106,.116,0],[1.02,.158,.106,.094,0],[1.08,.145,.10,.086,0]])
FALDA=Curva([[.34,.250,.190,.205,0],[.60,.226,.158,.178,0],[.80,.200,.126,.148,0],[.90,.186,.114,.132,0],[.97,.172,.110,.114,0],[1.03,.153,.106,.092,0],[1.08,.145,.10,.086,0]])
RECTO=Curva([[-.05,.088],[0,.095],[.4,.086],[1,.072],[1.5,.069],[2.3,.068]]);PITILLO=Curva([[-.05,.085],[0,.09],[.4,.078],[1,.058],[1.35,.057],[1.7,.045],[2.3,.042]])
AMPLIO=Curva([[-.05,.090],[0,.096],[.22,.088],[.5,.081],[1,.080],[2.3,.08]]);CORTO_M=Curva([[-.05,.09],[0,.098],[.5,.094],[1,.09],[2.3,.09]])
tobillo=lambda c,y=.045:lambda P:y*c.k-P[:,1]
def rodilla(c,t):return lambda P:np.where(P[:,0]>0,largo(P,c,'D','pierna'),largo(P,c,'I','pierna'))-t

def top(c,nombre,carpeta,prenda,n,manga,extra=[],nmano=520,torso=None,cierre=(.32,.42,.28),**o):
    L=[de(prenda,TELA,'arriba',n)]+extra
    if manga is not None:
        for p,q in piel_brazos(c,manga,cierre,**o):L.append(parte(p,q,PIEL,'arriba',nmano,bordes=False))
    if torso is not None:L.append(parte(*piel_torso(c,torso),PIEL,'arriba',420,bordes=False))
    termina(c,nombre,L,carpeta)
def bajo(c,nombre,carpeta,prenda,n,tipo,desde=None,modo='bajo',mat=BAJO,cinto=False,npie=300):
    L=[] if prenda is None else [de(prenda,mat,modo,n)]
    if desde is not None:L+=[parte(p,q,PIEL,'bajo',260 if tipo!='sandalia' else 420,bordes=False) for p,q in piernas(c,desde,tipo=='sandalia')]
    L+=[parte(p,q,SUELA if i==0 else CUERO,'bajo',(110 if i==0 else npie-60),bordes=False) for i,p,q in calza(c,tipo)]
    if cinto:L.append(parte(*cinturon(c),COMPLE,'bajo',160,bordes=False))
    termina(c,nombre,L,carpeta)
H,M=Cuerpo(False),Cuerpo(True)
P={}
def pieza(f):P[f.__name__]=f;return f

def _cabeza(c,nombre,d,edad):
    o=origen(c);f=lambda P:smin(cabeza(P,o,c.k,c.mujer,edad),smin(cuello(P,o,c.k,c.mujer,c.j),c.tronco(P),.03),.012)
    p,q=malla(f,V(-.15,1.36,-.17)*c.k,V(.15,1.80,.17)*c.k,.0028);p,q=recorta(p,q,ESCOTE(c)) if False else (p,q)
    p,q=recorta(p,q,lambda P:np.where(P[:,1]<1.50*c.k,ESCOTE(c)(P),-1))
    # más triángulos en la cara que en el cráneo, que va tapado
    def cuida(P):
        Q=(P-o)/c.k;cara=rampa(-.035,-.065,Q[:,2])*rampa(.0,.02,Q[:,1])*rampa(.15,.13,Q[:,1]);return np.clip(1-.93*cara,.05,1)
    termina(c,nombre,[parte(p,q,PIEL,'cabeza',1500,bordes=False)],d,cuida,(1,.3,.08))
@pieza
def h_cabeza(d):_cabeza(H,'h_cabeza',d,0)
@pieza
def h_cabeza2(d):_cabeza(H,'h_cabeza2',d,1.)
@pieza
def m_cabeza(d):_cabeza(M,'m_cabeza',d,0)
@pieza
def m_cabeza2(d):_cabeza(M,'m_cabeza2',d,1.)
def _pelo(c,nombre,d,f,n=750,mat=PELO,modo='pelo',caja=((-.14,-.02,-.20),(.14,.26,.21)),h=.003,extra=[]):
    o=origen(c);p,q=malla(lambda P:f(P,o,c.k,c.mujer),o+V(*caja[0])*c.k,o+V(*caja[1])*c.k,h)
    # solo la cara de fuera
    termina(c,nombre,[parte(p,q,mat,modo,n,bordes=False)]+extra,d)
for n,c,f,o in [('h_corto',H,pelo.corto,{}),('h_peinado',H,pelo.peinado,{}),('h_rizado',H,pelo.rizado,dict(n=900)),('h_entradas',H,pelo.entradas,{}),
    ('m_melena',M,pelo.melena,dict(n=1100,caja=((-.14,-.17,-.2),(.14,.26,.21)))),('m_media',M,pelo.media,dict(n=1000,caja=((-.14,-.05,-.2),(.14,.26,.21)))),
    ('m_coleta',M,pelo.coleta,dict(n=1000,caja=((-.14,-.05,-.2),(.14,.26,.21)))),('m_mono',M,pelo.mono,dict(n=900)),('m_senora',M,pelo.senora,dict(n=900))]:
    P[n]=lambda d,n=n,c=c,f=f,o=o:_pelo(c,n,d,f,**o)
@pieza
def h_gorra(d):
    o=origen(H);p,q=malla(lambda P:np.maximum(pelo.corto(P,o,1,False),(P[:,1]-o[1])-.150),o+V(-.12,.02,-.15),o+V(.12,.2,.16),.0035)
    _pelo(H,'h_gorra',d,pelo.gorra,700,TELA2,'gorro',extra=[parte(p,q,PELO,'pelo',350,bordes=False)])
@pieza
def m_sombrero(d):
    o=origen(M);k=M.k;p,q=malla(lambda P:np.maximum(pelo.melena(P,o,k,True),(P[:,1]-o[1])/k-.150),o+V(-.14,-.17,-.2),o+V(.14,.2,.21),.0035)
    _pelo(M,'m_sombrero',d,pelo.sombrero,800,TELA2,'gorro',((-.22,.08,-.22),(.22,.26,.24)),.0035,[parte(p,q,PELO,'pelo',800,bordes=False)])

@pieza
def h_camiseta(d):
    m=maniqui(H);top(H,'h_camiseta',d,camisola(H,TORSO_H,CORTA,.86,.66,redondo(H,.086,.070,.076),colisor=m),1100,.52)
@pieza
def h_polo(d):
    m=maniqui(H);top(H,'h_polo',d,camisola(H,TORSO_H,CORTA,.865,.60,redondo(H,.080,.070,.074),.02,colisor=m,rigidez=12,flexion=.8),1000,.46,[parte(*solapa(H),TELA2,'arriba',260,bordes=False)])
@pieza
def h_camisa(d):
    m=maniqui(H);top(H,'h_camisa',d,camisola(H,TORSO_HL,LARGA,.83,1.22,redondo(H,.080,.070,.074),.04,colisor=m,rigidez=14,flexion=1.2),1500,1.1,[parte(*solapa(H,.036,.02),TELA,'arriba',260,bordes=False)])
@pieza
def h_sudadera(d):
    m=maniqui(H);top(H,'h_sudadera',d,camisola(H,TORSO_HL,Curva([[-.25,.064],[0,.074],[.5,.070],[1,.066],[1.6,.058],[1.9,.046],[2,.036],[2.4,.034]]),.87,1.97,redondo(H,.080,.072,.076),.05,colisor=m,rigidez=10,flexion=3.),1500,1.8,[parte(*capucha(H),TELA,'arriba',420,bordes=False)],420)
@pieza
def m_camiseta(d):
    m=maniqui(M);top(M,'m_camiseta',d,talle(camisola(M,TORSO_M,CORTA_M,.90,.45,redondo(M,.112,.074,.092),.015,colisor=m,rigidez=9),M),1000,.33,torso=1.33)
@pieza
def m_blusa(d):
    m=maniqui(M);top(M,'m_blusa',d,camisola(M,TORSO_ML,LARGA_M,.85,1.45,redondo(M,.120,.074,.080),.05,colisor=m,rigidez=5,flexion=.15),1500,1.3,torso=1.33)
def _tirantes(c,bajo_=1.2):
    def g(P):
        Q=P/c.k;x=np.abs(Q[:,0]);y=Q[:,1]
        esc=np.where(Q[:,2]<.01,1.372,1.40)-0*x;banda=np.abs(x-.086)-.019
        borde=np.where(y>1.30,np.minimum(y-(esc+.25*np.clip(x-.04,0,.1)),banda),-1)
        sisa=(x-(.128+.10*np.clip(1.38-y,0,.12)))*1.
        return np.where(y>1.26,np.maximum(borde,np.where(y>1.28,sisa,-1)),-1)
    return g
@pieza
def m_tirantes(d):
    m=maniqui(M);k=M.k
    o=camisola(M,TORSO_M,None,.90,0,_tirantes(M),.01,colisor=m,rigidez=12,fijo=lambda P:rampa(1.36*k,1.40*k,P[:,1]))
    top(M,'m_tirantes',d,talle(o,M),800,.40,torso=1.24)
@pieza
def m_vestido(d):
    m=maniqui(M);k=M.k
    o=camisola(M,VESTIDO,CORTA_M,.47,.30,redondo(M,.125,.080,.094),.03,45,colisor=m,rigidez=5,flexion=.2,h=.0115)
    p,q=datos(o.data);L=[parte(p,q,TELA,'falda',1500)]
    for a in piel_brazos(M,.18):L.append(parte(*a,PIEL,'arriba',520,bordes=False))
    L.append(parte(*piel_torso(M,1.27),PIEL,'arriba',420,bordes=False));termina(M,'m_vestido',L,d)
@pieza
def h_vaquero(d):bajo(H,'h_vaquero',d,pantalon(H,CADERA_H,RECTO,tobillo(H,.030),colisor=maniqui(H,0),holgura=.035),1100,'zapatilla')
@pieza
def h_chino(d):bajo(H,'h_chino',d,pantalon(H,CADERA_H,RECTO,tobillo(H,.040),colisor=maniqui(H,0),holgura=.02,rigidez=18),1000,'zapato',cinto=True)
@pieza
def h_bermuda(d):bajo(H,'h_bermuda',d,pantalon(H,CADERA_H,AMPLIO,rodilla(H,.90),colisor=maniqui(H,0),holgura=.02),850,'zapatilla',.74)
@pieza
def m_vaquero(d):bajo(M,'m_vaquero',d,pantalon(M,CADERA_M,PITILLO,tobillo(M,.095),colisor=maniqui(M,0),holgura=.02),1000,'zapatilla',1.72)
@pieza
def m_short(d):bajo(M,'m_short',d,pantalon(M,CADERA_M,CORTO_M,rodilla(M,.36),colisor=maniqui(M,0),holgura=.01),600,'zapatilla',.2)
@pieza
def m_falda(d):
    k=M.k;m=maniqui(M,0);p,q=malla(lambda P:np.minimum(faldon(P,FALDA,k),M.tronco(P)-.006),(-.3,.3,-.28),(.3,1.06,.28),.011)
    p,q=recorta(p,q,lambda P:P[:,1]-1.02*k);p,q=recorta(p,q,lambda P:.44*k-P[:,1])
    o=tela(limpia(objeto('falda',p,q)),m,lambda P:rampa(.95*k,.985*k,P[:,1]),45,.05,5,.3,.2);bajo(M,'m_falda',d,o,900,'sandalia',.62,'falda')
@pieza
def m_piernas(d):bajo(M,'m_piernas',d,None,0,'sandalia',.55)

# ---------- complementos ----------
def correa(c,normal,punto,ancho=.016,sep=.011,arriba=True):
    n=unit(normal)
    def f(P):
        cu=smin(smin(c.tronco(P),c.brazo(P,'I'),.035),c.brazo(P,'D'),.035);return smax(np.abs(cu-sep)-.0034,np.abs((P-V(*punto))@n)-ancho,.002)
    return f
@pieza
def x_mochila(d):
    def b(P):
        Q=(P-V(0,1.235,.205))@giro(.06);e=caja(Q,(0,0,0),(.135,.195,.062),.05);b=caja(Q,(0,-.075,.060),(.105,.085,.028),.024);a=smax(np.abs(np.hypot(Q[:,0]/1.2,Q[:,1]-.195)-.026)-.005,np.abs(Q[:,2]+.03)-.008,.003)
        e=e+.003*np.sin(Q[:,1]*46+2*np.sin(Q[:,0]*21))*rampa(.03,.06,np.abs(Q[:,0]));return np.minimum(smin(e,b,.006),a)
    p,q=malla(b,(-.17,1.0,.10),(.17,1.48,.33),.0055)
    L=[parte(p,q,COMPLE,'mochila',620,bordes=False)]
    for s in (-1,1):
        f=lambda P:np.maximum(smax(np.abs(H.tronco(P)-.0165)-.0045,np.abs(P[:,0]-s*(.098+.02*rampa(1.35,1.2,P[:,1])))-.024,.004),1.17-P[:,1]);p,q=malla(f,(-.2,1.12,-.2),(.2,1.55,.18),.0055);L.append(parte(p,q,COMPLE,'arriba',170,bordes=False))
    termina(H,'x_mochila',L,d)
def posada(c,p,q,sep,carpeta,prendas,tope=.055):
    """Levanta una correa hasta que descansa sobre la más ancha de las prendas ya hechas."""
    cu=lambda P:smin(smin(c.tronco(P),c.brazo(P,'I'),.035),c.brazo(P,'D'),.035)
    e=.004;g=np.stack([cu(p+np.eye(3)[i]*e)-cu(p-np.eye(3)[i]*e) for i in range(3)],1);g/=np.maximum(norm(g)[:,None],1e-9);t=cu(p);b=p-g*t[:,None];alto=np.full(len(p),sep)
    for n in prendas:
        z=np.load(os.path.join(carpeta,n+'.npz'));T_=z['tri0'];v=z['pos0'];m=np.rint(z['ex0'][:,0])[T_[:,0]];T_=T_[(m==TELA)|(m==TELA2)]
        o=BVHTree.FromPolygons([tuple(x) for x in v],[tuple(int(i) for i in x) for x in T_])
        for i in range(len(p)):
            r=o.ray_cast(Vector(b[i]+g[i]*tope),Vector(-g[i]),tope+.02)
            if r[0] is not None:alto[i]=max(alto[i],tope-r[3]+.006)
    k=slice(None,None,max(1,len(p)//2500));B=b[k];cima=np.array([alto[norm(b-x)<.018].max() for x in B]);w=np.array([np.exp(-(norm(B-x)/.03)**2) for x in b]);cima=(w@cima)/w.sum(1)
    return b+g*(np.maximum(cima,alto)+t-sep)[:,None],q
@pieza
def x_bandolera(d):
    c=M;L=[];n=(.62,.62,.0);pt=(.0,1.19*c.k,0)
    f=correa(c,(.80,.60,0),(.0,1.20*c.k,0),.0125,.017);p,q=malla(f,(-.26,.80,-.2),(.26,1.52,.22),.0036);p,q=recorta(p,q,lambda P:.93*c.k-P[:,1]);p,q=posada(c,p,q,.017,d,('m_blusa','m_vestido','m_camiseta','m_tirantes'));L.append(parte(p,q,COMPLE,'arriba',300,bordes=False))
    b=lambda P:np.minimum(caja(P,(.205*c.k,.885*c.k,-.015),(.042,.075,.105),.026,giro(0,0,.10)),caja(P,(.238*c.k,.905*c.k,-.015),(.018,.052,.106),.014,giro(0,0,.10)));p,q=malla(b,(.12,.74,-.16),(.29,.98,.13),.005);L.append(parte(p,q,COMPLE,'arriba',260,bordes=False))
    termina(M,'x_bandolera',L,d)
@pieza
def x_tote(d):
    """Bolsa de tela colgada de la mano derecha."""
    c=M;a=c.j['manoD'];y=unit(c.j['finD']-a);m=a+y*.075;R=base(a,c.j['finD'],(1,0,0));L=[]
    def b(P):
        Q=(P-m)@R;q=Q-V(0,.33,0);w=.155+.02*np.sin(q[:,1]*14);e=caja(q,(0,0,0),(.165,.16,.040),.036)+.004*np.sin(q[:,0]*38+q[:,1]*22)+.004*np.sin(q[:,1]*31)
        asa=None
        for s in (-1,1):
            u=np.abs(np.hypot(Q[:,0]/.55,(Q[:,1]-.17)/1.02*.62)-.105);g=np.maximum(np.maximum(u*.6-.009,np.abs(Q[:,2]-s*.012*np.clip(Q[:,1]/.17,0,1))-.0048),Q[:,1]-.18);asa=g if asa is None else np.minimum(asa,g)
        return np.minimum(e,asa)
    ce=m+R@V(0,.22,0);p,q=malla(b,ce-.33,ce+.33,.0058);L.append(parte(p,q,COMPLE,'mano',480,bordes=False));termina(M,'x_tote',L,d)
def _enmano(c,nombre,d,f,tam,n,mat=DURO):
    a=c.j['manoD'];R=base(a,c.j['finD'],(1,0,0));p,q=malla(lambda P:f((P-a)@R/c.k),a-tam,a+tam,.004);termina(c,nombre,[parte(p,q,mat,'mano',n,bordes=False)],d)
for n_,c_ in (('h_movil',H),('m_movil',M)):P[n_]=lambda d,n_=n_,c_=c_:_enmano(c_,n_,d,lambda Q:caja(Q,(-.012,.118,-.030),(.037,.075,.0046),.0042,giro(-.12)),.22,90)
def _gafas(c,nombre,d):
    o=origen(c);k=c.k
    def f(P):
        Q=(P-o)/k;A=Q.copy();A[:,0]=np.abs(A[:,0]);z=-.0955+5.2*A[:,0]**2+.03*(A[:,1]-.11)
        l=np.maximum((np.abs((A[:,0]-.0335)/.0285)**2.6+np.abs((A[:,1]-.1095)/.0215)**2.6)**(1/2.6)*.024-.024,np.abs(Q[:,2]-z)-.0018)
        p=capsula(A,(.0,.1165,-.0945),(.010,.1165,-.0945),.0018);t=capsula(A,(.062,.1155,-.0745),(.0805,.1115,.004),.0022);return np.minimum(np.minimum(l,p),t)*k
    p,q=malla(f,o+V(-.1,.07,-.12),o+V(.1,.14,.03),.002);termina(c,nombre,[parte(p,q,DURO,'gorro',260,bordes=False)],d)
for n_,c_ in (('h_gafas',H),('m_gafas',M)):P[n_]=lambda d,n_=n_,c_=c_:_gafas(c_,n_,d)
# ---------- ciclista ----------
PUNO=(.92,1.32,.70)
@pieza
def c_torso(d):
    m=maniqui(H);top(H,'c_torso',d,camisola(H,TORSO_H,CORTA,.86,.90,redondo(H,.086,.070,.076),colisor=m),1700,.50,nmano=1100,cierre=PUNO,pulgar=1.)
@pieza
def c_brazos(d):
    """Brazos de la vista en primera persona: más finos y sin tronco."""
    m=maniqui(H);o=camisola(H,TORSO_H,CORTA,.86,.90,redondo(H,.086,.070,.076),colisor=m,h=.008,cuadros=32);p,q=datos(o.data);L=[]
    for l in 'ID':
        s=1 if l=='D' else -1;a,b=recorta(p,q,lambda P:np.where(P[:,0]*s>.12,.16-largo(P,H,l),1));L.append(parte(a,b,TELA,'arriba',900))
    for p,q in piel_brazos(H,.40,PUNO,h=.0026,pulgar=1.):L.append(parte(p,q,PIEL,'arriba',4200,bordes=False))
    termina(H,'c_brazos',L,d,None,(1,.35,.1))
def guanteLocal(Q,cierre,pulgar,lado):
    """Corte del guante sin dedos: positivo donde ya va la piel. Mitad de la primera falange y base del pulgar."""
    from cuerpo import DEDOS,capsula
    Q=np.stack([Q[:,0]*lado,Q[:,1],Q[:,2]],1);d=caja(Q,(.0,.042,.0),(.040,.046,.0135),.013);c=np.full(len(Q),-.02)
    def mira(e,v):
        nonlocal d,c
        m=e<d;c=np.where(m,v,c);d=np.minimum(d,e)
    for i,(u,v,fal,r) in enumerate(DEDOS):
        p=V(u,v-.012,.001);a=0.;ab=(u/.03)*.05
        for m,(l,z) in enumerate(zip(fal,cierre)):
            a+=z*(1+.1*i);w=V(np.sin(ab)*np.cos(a),np.cos(a)*np.cos(ab),-np.sin(a));q=p+w*(l+(.012 if m==0 else 0))
            mira(capsula(Q,p,q,r,r),(Q-p)@w-(.012+l*.60) if m==0 else np.full(len(Q),.02));p=q
    a=V(-.03,.022,-.006);b=a+V(-.024,.034,-.012-.008*pulgar);e=b+V(-.006+.016*pulgar,.030,-.006-.012*pulgar);g=e+V(.002+.012*pulgar,.022,-.002-.006*pulgar);w=unit(e-b)
    mira(capsula(Q,a,b,.0135,.0112),np.full(len(Q),-.02));mira(capsula(Q,b,e,.0108,.0098),(Q-b)@w-.008);mira(capsula(Q,e,g,.0098,.0078),np.full(len(Q),.02))
    return c
@pieza
def h_guantes(d):
    """Guantes de ciclista sin dedos, con ribetes y refuerzo en el dorso."""
    c=H;L=[]
    for l in 'ID':
        s=1 if l=='D' else -1;j=c.j;mk=c.k*1.06;a=j['mano'+l];R=base(a,j['fin'+l],(s,.0,0));lado=1 if (R[:,0]@V(0,0,-1))<0 else -1
        piel=lambda P:smin(c.ante(P,l),manoSuelta(P,j,l,mk,cierre=PUNO,pulgar=1.),.010);loc=lambda P:(P-a)@R/mk
        corte=lambda P:guanteLocal(loc(P),PUNO,1.,lado);puno=lambda P:(1.90-largo(P,c,l))*.25
        def f(P):
            t=.0024+.0013*np.exp(-((corte(P)+.0022)/.0026)**2)+.0015*rampa(-.016,-.012,puno(P));return piel(P)-t
        o,b=np.minimum(a,j['fin'+l])-.11,np.maximum(a,j['fin'+l])+.11
        p,q=malla(f,o,b,.0026);p,q=recorta(p,q,puno);p,q=recorta(p,q,corte);L.append(parte(p,q,COMPLE,'arriba',1500))
        def g(P):
            Q=loc(P);u=np.hypot(np.maximum(np.abs(Q[:,0])-.021,0),np.maximum(np.abs(Q[:,1]-.050)-.012,0))-.009
            return smax(smax(np.abs(piel(P)-.0040)-.0014,u*mk,.0015),-Q[:,2]*mk,.001)
        p,q=malla(g,o,b,.0026);L.append(parte(p,q,CUERO,'arriba',180,bordes=False))
    termina(H,'h_guantes',L,d,None,(1,.3,.09))
def _mano_modo(viejo):
    def f(c,P_,modo):
        if modo=='mano':W=np.zeros((len(P_),19));W[:,10]=1;return W
        return viejo(c,P_,modo)
    return f
pesos=_mano_modo(pesos)

if __name__=='__main__':
    a=sys.argv[sys.argv.index('--')+1:];d=a[0]
    for n in a[1:]:
        bpy.ops.wm.read_factory_settings(use_empty=True);t=time.time();P[n](d);print(n,round(time.time()-t,1),'s',flush=True)
