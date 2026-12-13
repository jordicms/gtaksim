"""Street modules in metres. Front faces -Z in the game."""
from math import sin, cos, pi, tau
from random import Random

def build(Part, group, color):
    import json
    from pathlib import Path
    shoots={"Cipres":[],"Olivo":[]}
    rng=Random(892)
    cream,brass,teak,slat,ink,clay,green,coral,aqua,porcelain=map(color,
        ('fff4d6','dca557','85482b','d69554','183536','ce673c','176960','df5034','65b5ab','fffcf0'))
    def place(p,name,x,z):
        p.finish(name,group('Base'+name,(x,0,z)))
    def pot(p,x,y,z,h,r):
        p.tube(clay,(x,y,z),(x,y+.87*h,z),r*.66,10,r)
        p.tube(color('ec8959'),(x,y+.8*h,z),(x,y+h,z),r*1.065,10)
        p.tube(teak,(x,y+h,z),(x,y+h+.008,z),r*.88,10)
    def terrace(name,fabric,side,scallop):
        p=Part()
        # A café table for two, bent tubular legs and a curved slatted back.
        p.tube(ink,(0,.02,0),(0,.08,0),.269,12,.19)
        p.tube(ink,(0,.06,0),(0,.75,0),.052)
        p.tube(brass,(0,.71,0),(0,.768,0),.449,20)
        p.tube(porcelain,(0,.769,0),(0,.781,0),.44,20)
        for k in (-1,1):
            x=.712*k
            for j in (-1,1):
                for i in (-1,1):
                    p.tube(ink,(x+i*.217,.015,j*.222),(x+i*.168,.46,j*.172),.018,6)
                p.tube(ink,(x+k*.17,.44,j*.177),(x+k*.267,.862,j*.21),.017,6)
            for i in range(-2,3):
                p.box(slat,x+i*.082,.455,0,.076,.045,.396)
            for i in range(-3,4):
                p.box(fabric,x+k*(.224-.004*i*i),.717,i*.058,.034,.269,.054,0,0,-k*.216)
            for h in (.58,.86):
                p.tube(ink,(x+k*(h*.22+.037),h,-.219),(x+k*(h*.22+.037),h,.219),.021,7)
            p.tube(porcelain,(k*.263,.784,0),(k*.263,.797,0),.107,14)
            p.tube(fabric,(k*.263,.797,0),(k*.263,.883,0),.05,12,.064)
            p.tube(teak,(k*.263,.884,0),(k*.263,.887,0),.055,12)
            p.tube(aqua,(k*.189,.786,.174*k),(k*.189,.967,.174*k),.039,8,.046)
        # Individually domed panels with folded valances.
        p.tube(teak,(0,.775,0),(0,2.978,0),.032)
        p.egg(brass,0,2.95,0,.071,.085,.071,8)
        n=12 if scallop else 10
        def point(a,r,y):return r*cos(a),y,r*sin(a)
        for i in range(n):
            angle=tau*i/n
            p.tube(teak,(0,2.12,0),point(angle,.81,2.583),.013,5)
            p.tube(teak,(0,2.874,0),point(angle,1.52,2.307),.016,6)
            cloth=cream if i%2 else fabric
            for j in range(3):
                rings=[]
                for idx in (j,j+1):
                    a=angle+tau*idx/(n*3)
                    sag=.036 if idx in (1,2) else 0
                    rings.append([point(a,r,y) for r,y in [(.028,2.94),(.8,2.65+sag),(1.54,2.347+sag),(1.54,2.315+sag),(.8,2.619+sag),(.028,2.91)]])
                p.loft(cloth,rings)
                rings=[]
                for idx in (j,j+1):
                    a=angle+tau*idx/(n*3)
                    base=2.211-(.083 if scallop and idx in (1,2) else 0)
                    rings.append([point(a,r,y) for r,y in [(1.543,2.353),(1.543,base),(1.521,base),(1.521,2.353)]])
                p.loft(cloth,rings)
        place(p,name,side,0)
    terrace('Coral',coral,-2,True)
    terrace('Marina',green,2,False)

    # Leaves tapered along a curved spine, with two differently lit faces.
    def agave(p,x,y,z,scale):
        for i in range(21):
            a=2.4*i
            def row(t):
                length=scale*(.78-i*.026)
                h=scale*(.31+.041*i)
                u=length*t**1.6
                v=h*(1.65*t-.65*t*t)
                w=(.012+.104*sin(pi*t))*scale
                return [(x+u*cos(a)-q*w*sin(a),y+v+b*w,z+u*sin(a)+q*w*cos(a))
                        for q,b in ((1,.24),(0,-.17),(-1,.24),(0,-.43))]
            p.loft(color(rng.choice(['468578','78ac86','609372','a8bc60'])),[row(t) for t in (0,.4,.73,1)],True)
    p=Part()
    pot(p,0,0,0,.61,.41)
    agave(p,0,.604,0,.94)
    place(p,'Agave',5,0)
    p=Part()
    p.tube(teak,(0,0,0),(0,3.8,0),.156,8,.078)
    for i in range(26):
        a=i*2.4
        t=i/25
        w=.48*(1-t**3)+.09
        shoots["Cipres"].append([w*.52*cos(a),1.1+4.46*t,w*.52*sin(a),.4+w*1.04])
        p.egg(color(rng.choice(['1e5236','3c6036','426d32','365e30'])),w*.52*cos(a),1.1+4.46*t,w*.52*sin(a),w*.42,.63-t*.31,w*.42,7)
    place(p,'Cipres',-6,0)
    p=Part()
    p.tube(teak,(0,0,0),(-.21,1.41,.03),.267,10,.154)
    p.tube(color('735741'),(-.2,.09,.04),(.028,1.143,.031),.14,8,.112)
    for i in range(9):
        a=i*2.4
        p.tube(color(['664b35','735741','76583f'][i%3]),(.42*cos(a),.018,.42*sin(a)),
               (-.13+.135*cos(a),.9+.3*cos(a),.131*sin(a)),.093,6,.053)
    for i in range(7):
        a=i*2.4
        tip=(cos(a)*1.28,1.9+rng.random()*.92,sin(a)*1.28)
        elbow=(cos(a)*.937,1.41+rng.random()*.44,sin(a)*.812)
        p.tube(color('76583f'),(-.175,1.09,0),elbow,.143,7,.084)
        p.tube(color('664b35'),elbow,tip,.091,7,.035)
        for j in range(8):
            b=j*2.4
            x,y,z=tip
            x+=cos(b)*(.28+j*.102)
            z+=sin(b)*(.28+j*.107)
            y+=rng.uniform(-.22,.45)
            shoots["Olivo"].append([x,y,z,.71])
            p.egg(color(rng.choice(['859747','6b8742','54773a','9ba963','486842'])),x,y,z,.235,.146,.204,6)
            p.tube(teak,tip,(x,y,z),.046,5,.018)
    place(p,'Olivo',0,5)
    path=Path(__file__).resolve().parents[1]/'assets'/'shoots.json'
    path.write_text(json.dumps({key:[[round(x,5) for x in pt] for pt in pts] for key,pts in shoots.items()}))

    # Signal housing. Live light discs are controlled by the simulation.
    p=Part()
    p.tube(ink,(0,0,0),(0,3.34,0),.069)
    p.tube(ink,(0,.016,0),(0,.56,0),.132,10,.087)
    p.tube(brass,(0,.56,0),(0,.622,0),.088)
    p.box(ink,0,3.2,-.12,.495,1.296,.263,.051)
    p.box(cream,0,3.2,-.26,.46,1.272,.022,.009)
    p.box(color('132122'),0,3.2,-.28,.419,1.226,.026)
    for i,y in enumerate([3.58,3.2,2.82]):
        p.tube(ink,(0,y,-.29),(0,y,-.331),.164,16)
        p.tube(color(['682021','75501d','148957'][i]),(0,y,-.33),(0,y,-.342),.135,20)
        for j in range(12):
            def arc(a):
                return [(cos(a)*r,y+sin(a)*r,z) for r,z in [(.182,-.29),(.182,-.505),(.165,-.505),(.165,-.29)]]
            p.loft(ink,[arc(pi*j/12),arc(pi*(j+1)/12)])
    place(p,'Semaforo',-5,4)
    # Four-metre shop bay with a tiled plinth, glazed doors and canvas awning.
    p=Part()
    p.box(color('f4dfbb'),0,1.94,.04,4,3.88,.4)
    p.box(ink,0,1.48,-.17,3.78,2.89,.1)
    for i in range(4):
        x=(i-1.5)*.906
        p.box(color('284850'),x,1.46,-.236,.863,2.69,.041)
        p.box(color('558181'),x,2.58,-.267,.86,.407,.031)
        p.box(brass,x,2.36,-.277,.891,.037,.058)
        if i in (0,3):
            for j in range(6):
                for k in range(3):
                    p.box([green,aqua,cream,green][(k+j*3)%4],x+(j-2.5)*.144,.171+.144*k,-.28,.14,.14,.057)
            p.box(teak,x,.587,-.322,.94,.068,.181)
            pot(p,x,.621,-.34,.213,.148)
            agave(p,x,.821,-.34,.245)
        else:
            p.box(brass,.124*(i*2-3),1.24,-.31,.035,.555,.108)
    for k in (-1,1):
        p.box(cream,k*1.905,1.64,-.201,.19,3.28,.36)
        p.box(teak,k*1.905,.28,-.225,.222,.54,.39)
        p.tube(ink,(k*1.84,2.258,-.363),(k*1.84,2.565,-1.59),.022,7)
    p.box(green,0,3.4,-.23,3.88,.76,.237)
    for y in (3.085,3.705):p.box(brass,0,y,-.358,3.766,.022,.035)
    p.box(cream,0,3.859,-.221,4.01,.161,.55)
    for i in range(17):
        c=green if i%2==0 else cream
        x=(i-8)*.228
        p.box(c,x,2.789,-.957,.228,.057,1.437,rx=-.32)
        p.box(c,x,2.465,-1.628,.228,.21,.038)
    place(p,'Fachada',-3,-5)

    p=Part()
    p.box(cream,0,.098,-.478,3.21,.196,1.062)
    p.box(color('345869'),0,1.293,-.03,1.57,2.511,.086)
    for k in (-1,1):
        p.box(green,k*1.129,1.371,-.051,.647,2.305,.098)
        for j in range(16):
            p.box(color('47847a'),k*1.129,.32+j*.139,-.132,.54,.091,.083,rx=.32)
        p.box(cream,k*.78,1.303,-.089,.065,2.473,.16)
        p.box(cream,k*1.521,.59,-.48,.146,.96,1.045)
    p.box(cream,0,1.303,-.089,.051,2.473,.16)
    for i in range(21):p.box(ink,(i-10)*.143,.671,-.954,.026,1.09,.025)
    p.box(teak,0,1.213,-.954,3.129,.069,.085)
    p.box(clay,.704,.975,-1.078,1.158,.315,.256)
    p.box(color('f49b5c'),.704,1.107,-1.078,1.219,.081,.303)
    for i in range(14):
        x=.215+i*.077
        z=-1.118+.064*cos(i*2.4)
        y=1.192+rng.random()*.16
        p.tube(color('43622c'),(x,1.14,-1.08),(x,y,z),.015,5,.008)
        for k in (-1,1):
            p.egg(color('477b41' if k<0 else '679447'),x+.039*k,1.171+.033*sin(i),z+.056*k,.077,.05,.101,5)
            p.egg(color(rng.choice(['fb6179','ab2347','ea3564'])),x+.018*k,y+.025*k,z-.053,.045,.04,.043,5)
    place(p,'Balcon',2,-5)
