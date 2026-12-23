"""Peinados, gorras y sombrero sobre la misma cabeza."""
from sdf import *
from cabeza import cabeza
LINEA=Curva([[-.3,.055],[.03,.05],[.06,.040],[.075,.024],[.088,-.004],[.1,-.018],[.12,-.036],[.14,-.045],[.155,-.052],[.168,-.066],[.178,-.092],[.186,-.13],[.4,-.2]])
def ruido(P,f,s=0):
    q=P*f+s;return (np.sin(q[:,0]+1.7*np.sin(q[:,1]*.9+s))*np.sin(q[:,1]*1.1+1.3*np.sin(q[:,2]))*np.sin(q[:,2]*.93+1.9*np.sin(q[:,0]*.8)))
def mechas(P,f=520,amp=.0011,dir=(0,.25,1),s=0):
    """Surcos que siguen la dirección del peinado."""
    d=unit(dir);q=P-(P@d)[:,None]*d;q=q+.004*np.stack([ruido(P,38,s),ruido(P,33,s+2),ruido(P,41,s+4)],1)
    return amp*(np.sin(q[:,0]*f)*.6+np.sin(q[:,1]*f*.71+1)*.5+np.sin((q[:,0]+q[:,2])*f*.43)*.6)
def dentroLinea(Q,alto=.0,nuca=.03):
    """Distancia al borde del pelo: positiva donde crece."""
    z0=LINEA(Q[:,1]-alto)[0]+.0035*ruido(Q,120,1)+.013*np.exp(-((np.abs(Q[:,0])-.050)/.016)**2)*np.clip((Q[:,1]-.14)/.02,0,1);return np.minimum(Q[:,2]-z0,Q[:,1]-nuca+.0*Q[:,2])
def casco(P,o,k,mujer,esp,edad=0,alto=0.,nuca=.03,surco=None,borde=.034):
    Q=(P-o)/k;d=cabeza(P,o,k,mujer,edad,False)/k
    r=np.clip(dentroLinea(Q,alto,nuca)/borde,-1,1);e=esp(Q)*np.power(np.maximum(r,0),.85)+np.minimum(r,0)*.012-.0012
    if surco is not None:e=e+surco(Q)*np.clip(r*2,0,1)
    return (d-e)*k
sube=lambda a,b,x:np.clip((x-a)/(b-a),0,1)**2*(3-2*np.clip((x-a)/(b-a),0,1))
def corto(P,o,k,m):return casco(P,o,k,m,lambda Q:.005+.010*sube(.12,.2,Q[:,1]),surco=lambda Q:mechas(Q,600,.0009,(0,.5,1)))
def peinado(P,o,k,m):
    d=casco(P,o,k,m,lambda Q:.0045+.020*sube(.135,.2,Q[:,1])+.008*sube(-.02,-.07,Q[:,2])*sube(.16,.19,Q[:,1]),surco=lambda Q:mechas(Q,430,.0019,(.5,.25,1)))
    Q=(P-o)/k
    t=elipse(Q,(.008,.203,-.052),(.052,.021,.036),giro(-.35,0,.12))-mechas(Q,400,.0018,(.6,.3,1),3)
    return smin(d/k,t,.018)*k
def rizado(P,o,k,m):
    bulto=lambda Q:.0045*ruido(Q,170)+.0035*ruido(Q,260,3)
    return casco(P,o,k,m,lambda Q:.010+.020*sube(.10,.19,Q[:,1]),surco=bulto)
def entradas(P,o,k,m):
    Q=(P-o)/k;d=casco(P,o,k,m,lambda Q:.0075*sube(.172,.135,Q[:,1])-.004*sube(.15,.175,Q[:,1]),edad=.6,surco=lambda Q:mechas(Q,600,.0008,(0,.4,1)))
    return d
def ondas(Q,a=.004):return a*np.sin(Q[:,1]*95+4*np.sin(Q[:,0]*22)+3*np.sin(Q[:,2]*26))
def melena(P,o,k,m,largo=-.13,vol=.0):
    Q=(P-o)/k;A=Q.copy();A[:,0]=np.abs(A[:,0])
    d=casco(P,o,k,m,lambda Q:.013+.008*sube(.12,.2,Q[:,1])+vol,nuca=-.02,surco=lambda Q:mechas(Q,430,.0018,(0,1,.35)))/k
    raya=.004*np.exp(-(Q[:,0]/.004)**2)*sube(.15,.2,Q[:,1]);d=d+raya
    # caída por detrás y a los lados, pegada al cuello y a los hombros
    y=Q[:,1];C=Curva([[largo-.02,.030,.012],[largo+.03,.066,.028],[-.03,.082,.040],[.03,.086,.052],[.09,.087,.06],[.14,.078,.06],[.18,.05,.04]])
    w,g=C(y);cz=np.interp(y,[-.16,-.06,.02,.1],[.070,.062,.048,.032])
    r=np.sqrt((A[:,0]/(w+vol))**2+((Q[:,2]-cz)/(g+vol))**2);rad=np.hypot(A[:,0],Q[:,2]-cz);c=np.where(r<.2,-.02,rad*(1-1/np.maximum(r,.2)))
    c=smax(c,np.maximum(largo-y,y-.18),.012)-mechas(Q,420,.0022,(0,1,.05))-ondas(Q,.0022)
    c=smax(c,-(cabeza(P,o,k,m,0,False)/k-.004),.004)
    # mechón delantero a cada lado de la cara
    f=capsula(A,(.071,.135,-.020),(.080,.045,-.012),.014,.017);f=smin(f,capsula(A,(.080,.045,-.012),(.083,largo+.05,.004),.017,.014),.01)-mechas(Q,420,.0018,(0,1,.05))-ondas(Q,.0018)
    return smin(d,smin(c,f,.012),.012)*k
def media(P,o,k,m):return melena(P,o,k,m,.005,.006)
def coleta(P,o,k,m):
    Q=(P-o)/k;d=casco(P,o,k,m,lambda Q:.0065+.004*sube(.12,.2,Q[:,1]),surco=lambda Q:mechas(Q,560,.0010,(0,.35,1)))/k
    p=[V(0,.165,.105),V(0,.168,.135),V(0,.135,.155),V(0,.085,.158),V(0,.03,.148),V(0,-.02,.135)];r=[.013,.020,.025,.025,.019,.007]
    c=None
    for a,b,x,y in zip(p,p[1:],r,r[1:]):
        e=capsula(Q,a,b,x,y);c=e if c is None else smin(c,e,.012)
    return smin(d,c-mechas(Q,420,.0022,(0,1,-.1)),.010)*k
def mono(P,o,k,m):
    Q=(P-o)/k;d=casco(P,o,k,m,lambda Q:.0068+.004*sube(.12,.2,Q[:,1]),surco=lambda Q:mechas(Q,560,.0010,(0,.35,1)))/k
    a=np.arctan2(Q[:,1]-.185,Q[:,0]);c=elipse(Q,(0,.188,.098),(.034,.031,.028))-.0028*np.sin(a*3+norm(Q-V(0,.188,.098))*240)
    return smin(d,c,.006)*k
def senora(P,o,k,m):
    return casco(P,o,k,m,lambda Q:.018+.013*sube(.11,.2,Q[:,1])+.006*sube(.0,.07,Q[:,2]),nuca=.018,surco=lambda Q:.0036*np.sin(Q[:,1]*150+5*np.sin(Q[:,0]*30+1)+4*np.sin(Q[:,2]*34))+mechas(Q,430,.0014,(.3,.6,1)))
def gorra(P,o,k,m):
    """Copa y visera. Devuelve la distancia de la tela."""
    Q=(P-o)/k;R=giro(-.10);q=(Q-V(0,.146,.013))@R
    copa=smax(elipse(q,(0,0,0),(.0815,.0870,.1020)),-(q[:,1]+.004),.004);copa=np.maximum(copa,-elipse(q,(0,-.004,0),(.0770,.0825,.0975)))
    vis=np.maximum(elipse(Q@giro(0)-V(0,.146,-.092),V(0,0,0),(.072,.2,.082)),0)
    arco=.154-1.9*(Q[:,0]**2)-.16*np.clip(-.09-Q[:,2],0,1)
    v=np.maximum(np.hypot(Q[:,0]/.069,(Q[:,2]+.080)/.094)-1,-.9)*.07;v=smax(v,np.abs(Q[:,1]-arco)-.0022,.002);v=smax(v,(Q[:,2]+.080),.004)
    b=elipse(q,(0,.0885,0),(.006,.004,.006))
    return np.minimum(smin(copa,v,.003),b)*k
def sombrero(P,o,k,m):
    Q=(P-o)/k;R=giro(-.08);q=(Q-V(0,.152,.012))@R;rad=np.hypot(q[:,0]/.96,q[:,2])
    copa=smax(np.hypot(q[:,0]/.9,q[:,2])-(.098-.16*np.clip(q[:,1],0,.1)),q[:,1]-.082,.022);copa=np.maximum(copa,-.006-q[:,1]);copa=np.maximum(copa,-(copa+.005))
    onda=.010*np.sin(np.arctan2(q[:,2],q[:,0])*2+.6)*sube(.1,.19,rad)-.10*np.clip(rad-.1,0,1)
    ala=smax(np.abs(q[:,1]-onda)-.0024,rad-.188,.002);ala=np.maximum(ala,.088-rad)
    return np.minimum(copa,ala)*k
