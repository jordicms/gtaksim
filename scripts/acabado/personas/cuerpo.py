"""Cuerpo de referencia: juntas, volúmenes y cabeza. Metros, y arriba, -z delante."""
from sdf import *

huesos=['pelvis','vientre','pecho','cuello','cabeza','brazoI','anteI','manoI','brazoD','anteD','manoD',
        'musloI','piernaI','pieI','puntaI','musloD','piernaD','pieD','puntaD']
padre=[-1,0,1,2,3,2,5,6,2,8,9,0,11,12,13,0,15,16,17]
ABIERTO=.62   # brazos separados del cuerpo en reposo

def juntas(mujer=False):
    k=.94 if mujer else 1
    hx,sx=(.086,.158) if mujer else (.092,.182)
    j={'pelvis':V(0,.955,0),'vientre':V(0,1.06,.004),'pecho':V(0,1.2,.012),'cuello':V(0,1.475,.022),'cabeza':V(0,1.565,.008)}
    for s,l in ((-1,'I'),(1,'D')):
        sh=V(s*sx/k,1.425,.012);d=V(s*np.sin(ABIERTO),-np.cos(ABIERTO),-.02);d=unit(d)
        e=sh+d*(.29 if not mujer else .283);d2=unit(d+V(0,0,-.13));w=e+d2*(.253 if not mujer else .245)
        j['brazo'+l]=sh;j['ante'+l]=e;j['mano'+l]=w;j['fin'+l]=w+unit(d2+V(0,0,-.03))*.19
        j['muslo'+l]=V(s*hx/k,.915,0);j['pierna'+l]=V(s*(hx/k+.012),.492,-.004);j['pie'+l]=V(s*(hx/k+.024),.082,.022);j['punta'+l]=V(s*(hx/k+.030),.022,-.105)
    return {n:p*k for n,p in j.items()}

# altura, medio ancho, delante, detrás, centro z
TH=Curva([[.80,.140,.075,.085,.0],[.88,.160,.094,.108,.0],[.95,.165,.103,.108,.0],[1.02,.155,.106,.092,.0],[1.10,.146,.104,.082,.002],[1.18,.152,.108,.088,.004],
 [1.28,.166,.118,.103,.006],[1.36,.170,.112,.112,.008],[1.42,.150,.088,.104,.012],[1.47,.095,.062,.075,.018],[1.52,.062,.056,.058,.018],[1.56,.057,.054,.056,.014]])
TM=Curva([[.80,.145,.075,.090,.0],[.87,.172,.092,.112,.0],[.94,.174,.099,.108,.0],[1.02,.150,.100,.084,.0],[1.10,.130,.094,.072,.002],[1.17,.134,.096,.078,.004],
 [1.27,.146,.102,.092,.006],[1.36,.149,.094,.098,.008],[1.42,.128,.074,.088,.012],[1.47,.078,.052,.062,.018],[1.52,.051,.047,.050,.018],[1.56,.048,.046,.049,.014]])
# a lo largo del miembro: fuera, dentro, delante, detrás
BRAZO=Curva([[-.2,.02,.02,.02,.02],[-.1,.042,.042,.044,.044],[.05,.052,.048,.052,.05],[.3,.047,.046,.05,.048],[.55,.043,.043,.048,.046],[.85,.037,.037,.039,.039],[1.05,.033,.033,.035,.034],[1.14,.018,.018,.018,.018]])
ANTE=Curva([[-.14,.018,.018,.018,.018],[-.05,.033,.033,.035,.035],[.1,.037,.038,.043,.039],[.28,.036,.039,.043,.039],[.55,.03,.032,.037,.034],[.8,.023,.024,.031,.029],[1.06,.0205,.0205,.029,.028]])
MUSLO=Curva([[-.22,.03,.03,.04,.04],[-.1,.072,.06,.07,.08],[.06,.089,.075,.092,.096],[.35,.08,.075,.084,.084],[.65,.067,.064,.071,.069],[.9,.057,.056,.061,.057],[1.0,.054,.053,.056,.054],[1.08,.047,.046,.048,.048],[1.15,.03,.03,.03,.03]])
PIERNA=Curva([[-.15,.03,.03,.03,.03],[-.07,.047,.046,.048,.048],[.08,.053,.052,.05,.058],[.27,.055,.053,.044,.071],[.45,.049,.047,.041,.064],[.7,.037,.036,.036,.045],[.9,.032,.031,.034,.036],[1.05,.034,.033,.038,.036],[1.12,.02,.02,.02,.02]])

class Cuerpo:
    def __init__(s,mujer=False,masa=0.):
        s.mujer,s.masa=mujer,masa;s.k=.94 if mujer else 1;s.j=juntas(mujer)
    def tronco(s,P,extra=0.):
        k=s.k;Q=P/k;y=Q[:,1]
        w,f,b,cz=(TM if s.mujer else TH)(y);m=s.masa
        g=np.exp(-((y-1.06)/.13)**2);w=w+m*(.03+.03*g);f=f+m*(.02+.085*g);b=b+m*(.018+.02*g)
        z=Q[:,2]-cz;n=2.35
        r=((np.abs(Q[:,0])/w)**n+(np.abs(z)/np.where(z<0,f,b))**n)**(1/n);rad=np.hypot(Q[:,0],z)
        d=np.where(r<.25,-.75*f,rad*(1-1/np.maximum(r,.25)))
        d=smax(d,np.maximum(.80-y,y-1.565),.02)
        A=Q.copy();A[:,0]=np.abs(A[:,0])
        if s.mujer:
            d=smin(d,elipse(A,(.066,1.262,-.075),(.06,.062,.058)),.03)
            d=smin(d,elipse(A,(.078,.895,.055),(.086,.09,.078)),.05)
            d=smin(d,capsula(A,(.03,1.515,.022),(.135,1.43,.014),.028,.036),.045)
        else:
            d=smin(d,elipse(A,(.076,1.318,-.07),(.082,.062,.05)),.04)
            d=smin(d,elipse(A,(.075,.905,.05),(.084,.088,.076)),.05)
            d=smin(d,capsula(A,(.035,1.525,.022),(.155,1.437,.014),.034,.042),.05)
            d=smin(d,elipse(A,(.085,1.33,.075),(.07,.085,.04)),.05)
        return d*k-extra
    def brazo(s,P,l,extra=0.):
        j=s.j;g=(.86 if s.mujer else 1)*(1+.35*s.masa);C=lambda c:_escala(c,g)
        d=torno(P,j['brazo'+l],j['ante'+l],(0,0,-1),_mano(C(BRAZO),l))
        # deltoides
        e=elipse(P,j['brazo'+l]+V(0,-.012,0),V(.053,.066,.056)*g)
        return smin(d,e,.03)-extra
    def ante(s,P,l,extra=0.):
        j=s.j;g=(.86 if s.mujer else 1)*(1+.2*s.masa)
        return torno(P,j['ante'+l],j['mano'+l],(0,0,-1),_mano(_escala(ANTE,g),l))-extra
    def muslo(s,P,l,extra=0.):
        g=(1. if s.mujer else 1)*(1+.3*s.masa)
        return torno(P,s.j['muslo'+l],s.j['pierna'+l],(0,0,-1),_mano(_escala(MUSLO,g),l))-extra
    def pierna(s,P,l,extra=0.):
        j=s.j;g=(.93 if s.mujer else 1)*(1+.15*s.masa)
        d=torno(P,j['pierna'+l],j['pie'+l],(0,0,-1),_mano(_escala(PIERNA,g),l))
        d=smin(d,elipse(P,j['pierna'+l]+V(0,.004,-.036)*g,V(.03,.036,.022)*g),.02)
        for sx in (-1,1):d=smin(d,elipse(P,j['pie'+l]+V(sx*.03,.004,.004)*g,V(.0095,.014,.012)*g),.012)
        return d-extra
    def todo(s,P,mano=True):
        d=s.tronco(P)
        for l in 'ID':
            a=smin(s.brazo(P,l),s.ante(P,l),.022);d=smin(d,a,.035)
            m=smin(s.muslo(P,l),s.pierna(P,l),.03);d=smin(d,m,.045)
            if mano:d=smin(d,manoSuelta(P,s.j,l,s.k*(.98 if s.mujer else 1.06)),.008)
            d=smin(d,pie(P,s.j,l,s.k),.012)
        return d
def _escala(c,g):
    q=Curva.__new__(Curva);q.u=c.u;q.v=c.v*g;return q
def _mano(c,l):
    # El eje lateral de torno apunta siempre al mismo lado; en la izquierda se cruza.
    if l=='D':return c
    q=Curva.__new__(Curva);q.u=c.u;q.v=c.v[:,[1,0,2,3]];return q

def pie(P,j,l,k):
    a=j['pie'+l];x=a[0];s=1 if l=='D' else -1
    d=capsula(P,a+V(0,-.03,.0)*k,V(x+s*.006,.026*k,(-.1)*k),.036*k,.02*k)
    d=smin(d,elipse(P,V(x+s*.005,.022*k,-.115*k),V(.044,.02,.05)*k),.03)
    return smin(d,elipse(P,a+V(0,-.045,.03)*k,V(.031,.034,.036)*k),.02)

def base(a,b,frente):
    """Ejes locales: y de a hacia b, z el dorso indicado, x el que queda."""
    y=unit(np.asarray(b)-a);z=np.asarray(frente,float);z=unit(z-y*(z@y));return np.stack([np.cross(y,z),y,z],1)
# Dedos: arranque (ancho, largo), falanges, radio, y cuánto se cierra cada junta.
DEDOS=[(-.0295,.088,(.044,.026,.021),.0084),(-.0098,.0925,(.049,.030,.022),.0087),(.0098,.089,(.045,.028,.022),.0083),(.0285,.081,(.035,.021,.019),.0073)]
def manoLocal(Q,cierre=(.32,.42,.28),abre=.0,pulgar=0.,lado=1):
    """Mano abierta hacia +y, dorso en +z. El índice queda en x negativo*lado."""
    x,y,z=Q[:,0]*lado,Q[:,1],Q[:,2];Q=np.stack([x,y,z],1)
    d=caja(Q,(.0,.048,.0),(.040,.046,.0135),.013)
    d=smin(d,elipse(Q,(-.024,.03,-.009),(.019,.034,.014)),.012)   # eminencia del pulgar
    d=smin(d,elipse(Q,(.024,.036,-.006),(.015,.036,.012)),.012)
    d=smin(d,capsula(Q,(0,-.012,0),(0,.02,0),.022,.024),.016)
    dedos=None
    for i,(u,v,fal,r) in enumerate(DEDOS):
        p=V(u,v-.012,.001);a=0.;ab=(u/.03)*(.05+abre)
        for m,(l,c) in enumerate(zip(fal,cierre)):
            a+=c*(1+.1*i);dirc=V(np.sin(ab)*np.cos(a),np.cos(a)*np.cos(ab),-np.sin(a));q=p+dirc*(l+(.012 if m==0 else 0))
            e=capsula(Q,p,q,r*(1.06-.08*m),r*(1.0-.09*m))
            if m:e=smin(e,elipse(Q,p+V(0,0,.0015),V(r,r,r)*1.06),.004)
            dd=e if m==0 else smin(dd,e,.003);p=q
        dedos=dd if dedos is None else np.minimum(dedos,dd)
        d=smin(d,elipse(Q,(u,v-.004,.008),(.0088,.0095,.0075)),.007)   # nudillos
    d=smin(d,dedos,.0055)
    a=V(-.03,.022,-.006);b=a+V(-.024,.034,-.012-.008*pulgar);c=b+V(-.006+.016*pulgar,.030,-.006-.012*pulgar);e=c+V(.002+.012*pulgar,.022,-.002-.006*pulgar)
    t=smin(capsula(Q,a,b,.0135,.0112),smin(capsula(Q,b,c,.0108,.0098),capsula(Q,c,e,.0098,.0078),.004),.006)
    return smin(d,t,.012)
def manoSuelta(P,j,l,k,R=None,**o):
    a=j['mano'+l];s=1 if l=='D' else -1
    if R is None:R=base(a,j['fin'+l],(s,.0,0))        # el dorso mira hacia fuera, el pulgar delante
    Q=(P-a)@R/k
    lado=1 if (R[:,0]@V(0,0,-1))<0 else -1
    return manoLocal(Q,lado=lado,**o)*k
