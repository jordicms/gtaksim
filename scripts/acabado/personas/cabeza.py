"""Cabeza: mismos puntos de ojos, boca y nariz en todas, para pintarlos luego."""
from sdf import *
# Coordenadas de cabeza: x lado, y altura desde el mentón, z atrás desde el eje de las orejas.
OJO=V(.0315,.1115,-.0712);R_OJO=.0128
def cabeza(P,o,k=1.,mujer=False,edad=0.,orejas=True):
    Q=(P-o)/k;A=Q.copy();A[:,0]=np.abs(A[:,0]);y=Q[:,1];m=1 if mujer else 0
    q=.9 if mujer else 1
    d=elipse(A,(0,.142,.014),(.0755,.0835,.0955))
    d=smin(d,elipse(A,(0,.128,.045),(.066,.066,.068)),.03)
    # cara: del mentón a la frente
    C=Curva([[-.004,.015*q,.066,.03],[.006,.030*q,.079-.003*m,.03],[.02,.0455*q,.083-.002*m,.02],[.04,.0565*q,.0835-.001*m,.03],[.06,.0640*(1-.02*m),.083,.03],[.085,.0685,.0815,.03],[.105,.0695,.0805,.03],[.125,.0705,.0850-.002*m,.03],[.15,.069,.083,.03],[.17,.06,.07,.03]])
    w,f,b=C(y);n=2.2;z=Q[:,2]
    r=((A[:,0]/w)**n+(np.abs(z)/np.where(z<0,f,b))**n)**(1/n);rad=np.hypot(A[:,0],z)
    c=smax(np.where(r<.25,-.01,rad*(1-1/np.maximum(r,.25))),np.maximum(-.002-y,y-.17),.014)
    d=smin(d,c,.022)
    # mandíbula
    d=smin(d,capsula(A,(.0525*q,.038,.004),(.024*q,.0095,-.058),.0145,.0135),.028)
    d=smin(d,elipse(A,(0,.0125,-.0735),V(.0185,.0135,.0125)*(1-.12*m)),.016)
    # mejilla, pómulos y ceja
    d=smin(d,elipse(A,(.036,.060,-.056),(.026,.026,.022)),.026)
    d=smin(d,elipse(A,(.0465,.0845,-.0545),(.021,.015,.0165)),.024)
    d=smin(d,capsula(A,(.012,.1275,-.0815),(.048,.1285,-.0625),.0082-.0026*m,.0068-.002*m),.018)
    # cuencas
    d=smax(d,-elipse(A,(.0305,.1125,-.0935),(.0195,.0108,.0135)),.014)
    # globo con párpados
    d=smin(d,norm((A-OJO)*V(.93,1.04,1))-R_OJO,.0042)
    d=smin(d,capsula(A,OJO+V(-.0125,.0062,-.0072),OJO+V(.0135,.0052,-.0042),.0026,.0024),.005)
    d=smin(d,capsula(A,OJO+V(-.0115,-.0072,-.0058),OJO+V(.0125,-.0052,-.0038),.0018,.0016),.005)
    # nariz
    n1=capsula(A,(0,.121,-.0815),(0,.0845,-.0965),.0086-.001*m,.0102-.0014*m)
    n2=elipse(A,(0,.0785,-.0995),V(.0112,.0092,.0098)*(1-.12*m));al=elipse(A,(.0122,.0752,-.0905),V(.0078,.0072,.0100)*(1-.08*m))
    nz=smin(smin(n1,n2,.010),al,.008)
    d=smin(d,nz,.011)
    d=smax(d,-elipse(A,(.0064,.0690,-.0945),(.0034,.0032,.0048)),.0025)
    # boca: hueco entre labios, labio de arriba y de abajo
    d=smin(d,elipse(A,(0,.0505,-.0775),(.0255,.019,.0135)),.012)
    sup=capsula(A,(.0035,.0545,-.0900),(.0225,.0497,-.0800),.0042+.0008*m,.0020);inf=capsula(A,(0,.0450,-.0888),(.0185,.0485,-.0812),.0054+.0006*m,.0024)
    d=smin(d,smin(sup,inf,.0008),.0045)
    d=smax(d,-capsula(A,(0,.0502,-.0948),(.0245,.0495,-.0822),.0011),.0018)
    d=smax(d,-elipse(A,(0,.0645,-.0935),(.0032,.006,.0028)),.005)
    # pliegue de la mejilla
    g=.0011+.0016*edad
    d=smax(d,-capsula(A,(.0175,.0755,-.0905),(.0325,.0475,-.0805),g*1.2,g),.010)
    if edad>.4:
        d=smax(d,-capsula(A,(.02,.0985,-.0885),(.043,.095,-.0765),.0012,.0008),.005)
        d=smin(d,elipse(A,(.034,.022,-.05),(.017,.014,.018)),.012)
    if orejas:
        R=giro(.12,.35,-.12)
        o1=elipse(A,(.0785,.098,.008),(.0052,.0305,.0185),R);o1=smax(o1,-elipse(A,(.0845,.101,.0045),(.0048,.0195,.0098),R),.004)
        o1=smin(o1,elipse(A,(.0745,.0745,.0005),(.0045,.009,.0075)),.006)
        d=smin(d,o1,.0045)
    return d*k
def cuello(P,o,k,mujer,j):
    g=.86 if mujer else 1
    a=j['cuello']+V(0,-.05,.004);b=j['cabeza']+V(0,.05,.016)
    d=capsula(P,a,b,.0565*g*k,.0535*g*k)
    A=P.copy();A[:,0]=np.abs(A[:,0])
    d=smin(d,capsula(A,o+V(.058,.075,.02)*k,j['cuello']+V(.012,-.018,-.045)*k,.011*k,.0075*k),.018)
    if not mujer:d=smin(d,elipse(P,j['cuello']+V(0,.052,-.0445)*k,(.009,.013,.011)),.012)
    return d
