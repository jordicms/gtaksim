"""Zapatillas, zapatos y sandalias en ejes del pie: x fuera, y arriba, z atrás; origen en el suelo bajo el tobillo."""
from sdf import *
from cuerpo import pie
def suela(Q,ancho=.047,largo=(-.178,.062),alto=.024,fino=0.):
    z=Q[:,2];t=np.clip((z-largo[0])/(largo[1]-largo[0]),0,1)
    w=np.interp(t,[0,.04,.15,.32,.55,.78,.93,1],[0,.55,.9,1,.80,.72,.62,0])*ancho;c=np.interp(t,[0,.3,.6,1],[-.010,-.001,.003,0])
    d=np.abs(Q[:,0]-c)-w;d=np.where((z<largo[0])|(z>largo[1]),np.maximum(d,np.maximum(largo[0]-z,z-largo[1])),d)
    sube=.012*np.clip((-.12-z)/.06,0,1)**2
    return d*.75,Q[:,1]-sube
def zapatilla(Q):
    d,y=suela(Q,.050);piso=smax(d,np.abs(y-.014)-.014,.005)
    # empeine: horma alta en el tobillo que baja hacia la puntera
    h=Curva([[-.18,.030],[-.165,.050],[-.13,.062],[-.08,.079],[-.03,.106],[.0,.110],[.03,.107],[.05,.100],[.062,.06]])(Q[:,2])[0]
    d2,_=suela(Q,.0475,(-.174,.060));y=Q[:,1];lado=d2+.010*np.clip((y-.03)/.08,0,1)+.022*np.clip((y-.055)/.05,0,1)
    cue=smax(lado,y-h,.022);cue=smax(cue,.012-y,.003)
    hueco=np.maximum(capsula(Q,(0,.05,.018),(0,.2,.010),.033,.037),.062-y);cue=smax(cue,-hueco,.004)
    len_=smax(np.abs(Q[:,0])-.017,np.abs(y-(h+.001))-.004,.003);len_=np.maximum(len_,np.maximum(Q[:,2]+.028,-.108-Q[:,2]))
    return piso,smin(cue,len_,.003)
def zapato(Q):
    d,y=suela(Q,.045,(-.182,.060));piso=smax(d,np.abs(y-.008)-.008,.003);tac=np.maximum(np.maximum(d,np.abs(Q[:,1]-.011)-.011),.012-Q[:,2]);piso=np.minimum(piso,tac)
    h=Curva([[-.185,.022],[-.17,.036],[-.13,.050],[-.08,.066],[-.03,.088],[.0,.082],[.03,.082],[.05,.082],[.062,.05]])(Q[:,2])[0]
    d2,_=suela(Q,.0430,(-.180,.058));y=Q[:,1];cue=smax(d2+.018*np.clip((y-.04)/.05,0,1),y-h,.020);cue=smax(cue,.008-y,.002)
    hueco=np.maximum(capsula(Q,(0,.05,.016),(0,.2,.010),.031,.037),.052-y);return piso,smax(cue,-hueco,.003)
def sandalia(Q,piel):
    d,y=suela(Q,.045,(-.172,.058));piso=smax(d,np.abs(y-.009)-.009,.003)
    t=np.minimum(np.abs(Q[:,2]+.098+.25*Q[:,0])-.010,np.abs(Q[:,2]+.055-.2*Q[:,0])-.008)
    ta=np.maximum(np.abs(Q[:,1]-.092-.12*Q[:,2])-.006,-.03-Q[:,2]*0-1)
    tira=smax(piel-.0035,np.minimum(np.maximum(t,.012-Q[:,1]),ta),.002)
    return piso,np.maximum(tira,-(piel+.002))
