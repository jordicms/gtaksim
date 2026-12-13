"""Brisa | Colección litoral. Rebuild with Blender in background mode."""
try:
    import bpy
except ModuleNotFoundError:
    bpy=None
BLENDER=bpy is not None
if BLENDER:
    import bmesh
    from mathutils import Vector
else:
    import glb_portable as glb
    from glb_portable import Vector
from math import sin, cos, pi, tau
from pathlib import Path
BASE = Path(__file__).resolve().parents[1]
import sys
PASEO='--paseo' in sys.argv
title='Paseo' if PASEO else 'Litoral'
if BLENDER:
    target=BASE/'blender'/f'{title}.blend'
    target.parent.mkdir(exist_ok=True)
    if target.exists():
        raise FileExistsError(f'Ya existe {target}. Guárdalo con otro nombre antes de regenerarlo.')
    if bpy.app.background:
        bpy.ops.wm.read_factory_settings(use_empty=True)
    elif bpy.data.filepath or bpy.data.is_dirty or set(bpy.data.objects.keys())-{'Cube','Camera','Light'}:
        raise RuntimeError('Abre una escena General nueva, vacía y sin cambios antes de ejecutar el generador.')
    else:
        for obj in list(bpy.data.objects):
            bpy.data.objects.remove(obj,do_unlink=True)
    S=bpy.context.scene
    S.unit_settings.system='METRIC'
    
# Coordinates in game space, converted to Blender at the mesh boundary.
def xyz(v): return (v[0],-v[2],v[1]) if BLENDER else v
def linear(x):
    x/=255
    return x/12.92 if x<.04045 else ((x+.055)/1.055)**2.4
def color(c): return tuple(linear(x) for x in bytes.fromhex(c))+(1.,)
def mat(name,c,rough=.52,metal=0):
    if not BLENDER:return glb.mat(name,color(c),rough,metal)
    m=bpy.data.materials.new(name);m.use_nodes=True;m.diffuse_color=color(c)
    bs=m.node_tree.nodes.get('Principled BSDF')
    bs.inputs['Base Color'].default_value=m.diffuse_color
    bs.inputs['Roughness'].default_value=rough;bs.inputs['Metallic'].default_value=metal
    return m
def shade(c):return (bpy.data.materials.get(c) if BLENDER else None) or mat(c,c)
rub=mat('Goma','20232a',.91)
ink=mat('Grafito','111a25',.32)
metal=mat('Cromo','c7d4da',.27,.5)
alloy=mat('Aleacion','82929f',.33,.5)
glass=mat('Vidrio','244055',.14,.18)
ivory=mat('Marfil','fff1d2',.36)
red=mat('Freno','cf152a',.23)
white=mat('Faro','f4ffff',.19)
amber=mat('Intermitente','ff9630',.29)
def group(name,pos):
    global collection
    if not BLENDER:return glb.Node(name,pos)
    collection=bpy.data.collections.new(name)
    S.collection.children.link(collection)
    ob=bpy.data.objects.new(name,None);collection.objects.link(ob)
    ob.empty_display_size=.22;ob.location=xyz(pos)
    return ob
class Part:
    def __init__(self):
        self.v=[];self.f=[];self.m=[];self.s=[];self.centers=[]
    def face(self,ids,m,smooth=False):
        self.centers.append(self.center)
        self.f.append(ids);self.m.append(m);self.s.append(smooth)
    def loft(self,m,rings,smooth=False):
        self.center=Vector(tuple(sum(col)/(len(rings)*len(rings[0])) for col in zip(*(pt for row in rings for pt in row))))
        n=len(rings[0]);start=len(self.v)
        for i,row in enumerate(rings):
            self.v.extend(row)
            j=start+i*n
            if i:
                for k in range(n):
                    a=j+k;b=j+(k+1)%n
                    self.face((a-n,b-n,b,a),m,smooth)
        self.face(tuple(range(start+n-1,start-1,-1)),m)
        self.face(tuple(range(j,j+n)),m)
    def hull(self,m,levels):
        # y height, half-width, nose, tail, corner radius.
        rings=[]
        for y,w,a,b,r in levels:
            rings.append([ (x,y,z) for x,z in [(-w+r,a),(w-r,a),(w-.28*r,a+.28*r),(w,a+r),(w,b-r),(w-.28*r,b-.28*r),(w-r,b),(-w+r,b),(-w+.28*r,b-.28*r),(-w,b-r),(-w,a+r),(-w+.28*r,a+.28*r)]])
        self.loft(m,rings)
    def box(self,m,x,y,z,w,h,d,r=0,rx=0,rz=0):
        def project(u,v,t):
            f=v*cos(rx)-t*sin(rx);g=t*cos(rx)+v*sin(rx)
            return x+u*cos(rz)-f*sin(rz),y+f*cos(rz)+u*sin(rz),z+g
        if r<0:raise ValueError("El bisel no puede ser negativo")
        w/=2;h/=2;d/=2;r=min(r,w*.8,h*.8,d*.8)
        levels=[(-h,0),(h,0)] if not r else [(-h,r*.65),(-h+r*.65,0),(h-r*.65,0),(h,r*.65)]
        rings=[]
        for v,q in levels:
            a=w-q;b=d-q;l=r-q
            coords=[(-a,-b),(a,-b),(a,b),(-a,b)] if not r else [(-a+l,-b),(a-l,-b),(a,-b+l),(a,b-l),(a-l,b),(-a+l,b),(-a,b-l),(-a,-b+l)]
            rings.append([project(u,v,t) for u,t in coords])
        self.loft(m,rings)
    def tube(self,m,a,b,r,n=10,end=None,smooth=True):
        a,b=Vector(a),Vector(b)
        axis=(b-a).normalized()
        u=axis.orthogonal().normalized();v=axis.cross(u)
        self.loft(m,[[p+rad*(cos(t*tau/n)*u+sin(t*tau/n)*v) for t in range(n)] for p,rad in [(a,r),(b,end or r)]],smooth)
    def oval(self,m,levels,n=12,smooth=True):
        self.loft(m,[[(x+w*cos(i*tau/n),y,z+d*sin(i*tau/n)) for i in range(n)] for x,y,z,w,d in levels],smooth)
    def egg(self,m,x,y,z,w,h,d,n=10):
        self.oval(m,[(x,y+h*sin(t),z,w*cos(t),d*cos(t)) for t in [-1.4,-.78,0,.78,1.4]],n)
    def finish(self,name,parent,pivot=(0,0,0),origin=(0,0,0)):
        if not BLENDER:return glb.part(self,name,parent,pivot,origin)
        mesh=bpy.data.meshes.new(name+'Mesh')
        mesh.from_pydata([xyz(Vector(p)-Vector(pivot)) for p in self.v],[],self.f)
        mats=list(dict.fromkeys(self.m))
        for m in mats: mesh.materials.append(m)
        for i,f in enumerate(mesh.polygons):
            f.material_index=mats.index(self.m[i]);f.use_smooth=self.s[i]
        bm=bmesh.new();bm.from_mesh(mesh)
        bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces));bm.to_mesh(mesh);bm.free()
        mesh.update()
        ob=bpy.data.objects.new(name,mesh);collection.objects.link(ob)
        ob.parent=parent;ob.location=xyz(Vector(pivot)-Vector(origin))
        return ob

def wheel(p,x,y,z,r,side,spokes=6):
    def disc(m,t,u,rad):
        p.tube(m,(x+side*t,y,z),(x+side*u,y,z),rad*r,20)
    disc(rub,-.114,.09,.994);disc(rub,.09,.112,.946)
    disc(metal,.111,.117,.702);disc(ink,.117,.119,.639)
    disc(alloy,.118,.121,.46);disc(ink,.121,.124,.37)
    for i in range(spokes):
        a=tau*i/spokes
        p.tube(metal,(x+side*.132,y+r*.13*cos(a),z+r*.13*sin(a)),(x+side*.124,y+r*.663*cos(a+.15),z+r*.663*sin(a+.15)),.027,5,.021,False)
    disc(metal,.119,.139,.208);disc(ink,.139,.142,.118)

def car(i,name,paint):
    root=group(name,(-3.05+i*3.05,0,0))
    c=mat('Laca'+name,paint,.25,.19)
    van=i==2;suv=i==1
    L,w,hood,roof,nose,A,B,tail,axle,r=[
      (1.97,.865,.91,1.49,-1.17,-.50,1.19,1.78,1.22,.321),
      (2.24,.94,1.07,1.68,-1.35,-.59,1.37,2.025,1.36,.364),
      (2.36,.955,1.12,2.045,-2.14,-1.66,2.12,2.34,1.46,.356)][i]
    cap=ivory if van or i==0 else ink
    H=roof-.085;low=hood+.01
    for far in [False,True]:
        p=Part();box=p.box
        p.hull(c,[(.22,w-.08,-L+.08,L-.065,.19),(.39,w,-L,L,.18),
            (hood-.142,w,-L+.017,L-.024,.18),(hood-.035,w-.041,-L+.086,L-.06,.195),
            (hood,w-.078,-L+.18,L-.12,.2)])
        p.hull(glass,[(low-.025,w-.081,nose,tail,.106),(H,w-.18,A,B,.125)])
        p.hull(cap,[(H-.014,w-.158,A-.056,B+.081,.116),(roof-.025,w-.19,A-.01,B+.044,.16),(roof,w-.29,A+.108,B-.12,.17)])
        box(ink,0,.311,-L+.008,w*1.73,.14,.091)
        box(ink,0,.306,L-.015,w*1.76,.161,.106)
        box(ink,0,hood-.32,-L+.013,1.06,.228,.076)
        for k in [-1,1]:
            x=k*(w-.226)
            if not far:
                for f,g,t in [(nose+.063,A+.06,.045),(tail-.06,B-.065,.085),(.12 if not van else -0.75,.175 if not van else -.75,.042)]:
                    p.tube(cap if van else c if f>1 else ink,(k*(w-.086),low-.015,f),(k*(w-.18),H+.005,g),t,6)
            if van:
                p.hull(ivory,[(low-.018,w-.067,-.774,tail+.012,.09),(H+.01,w-.158,-.774,B+.01,.09)]) if k>0 else None
                if k>0: box(ivory,0,hood-.034,0,1.84,.045,4.42)
            if not van and suv:
                p.tube(ink,(k*.617,roof+.017,-.36),(k*.617,roof+.017,1.24),.029,6)
            # Signature lights and lower bumper
            if i==0 and not far:
                for rad,u,m in [(.155,.03,ink),(.132,.049,metal),(.114,.064,white),(.079,.069,glass)]:
                    p.tube(m,(x,hood-.182,-L+.05),(x,hood-.182,-L-u),rad,16)
            else:
                box(ink,x,hood-.173,-L+.009,.422,.175,.094)
                box(white,x,hood-.154,-L-.042,.355,.072,.022)
                if suv: box(white,x+k*.167,hood-.242,-L-.04,.035,.18,.019)
            box(ink,x,hood-.167,L-.006,.4,.192,.086)
            box(red,x,hood-.145,L+.043,.35,.087,.021)
            if far:
                for z in [-axle,axle]:
                    p.tube(rub,(k*(w-.19),r,z),(k*(w+.034),r,z),r,10)
                    p.tube(alloy,(k*(w+.034),r,z),(k*(w+.043),r,z),r*.62,8)
                continue
            box(red,x+.142*k,hood-.229,L+.042,.064,.13,.02)
            box(amber,x+k*.169,hood-.29,L+.044,.055,.047,.021)
            box(amber,k*(w-.136),hood-.342,-L-.016,.104,.049,.043)
            box(ink,k*(w-.014),.258,0,.09,.133,axle*2-.5)
            box(metal,k*(w+.033),.30,0,.012,.02,axle*2-.61)
            # Wheel arches follow the tyre, with a dark inner liner.
            for z in [-axle,axle]:
                p.tube(ink,(k*(w-.18),r,z),(k*(w+.004),r,z),r+.034,20)
                for j in range(10):
                    def pt(t): return (k*(w+.012),r+(r+.047)*sin(t),z+(r+.047)*cos(t))
                    p.tube(ink if suv else c,pt(j*pi/10),pt((j+1)*pi/10),.033 if suv else .021,5)
            u=nose+.24
            p.tube(ink,(k*(w-.1),hood,u),(k*(w+.082),hood+.11,u+.04),.035,7)
            box(ink,k*(w+.101),hood+.14,u,.207,.116,.159,.044)
            box(c,k*(w+.101),hood+.163,u-.031,.207,.083,.125,.032)
            box(alloy,k*(w+.101),hood+.145,u+.08,.153,.068,.011)
            box(metal,k*(w-.062),hood-.005,(nose+tail)/2,.023,.024,tail-nose-.05)
            for door in ([-.88,.21] if van else [.015,.873]):
                box(ink,k*(w+.008),hood-.154,door,.035,.043,.175)
                box(metal,k*(w+.03),hood-.14,door,.021,.023,.159)
            for seam in ([0.18,-.72] if van else [.166]):
                box(ink,k*(w+.002),.52*hood+.14,seam,.012,hood-.454,.008)
            if van:
                box(ivory,k*(w+.002),hood-.12,0,.014,.042,4.38)
                for j in range(5):box(ink,k*(w+.012),hood-.216,1.475+.083*j,.017,.106,.032)
            if suv:
                box(ink,k*.606,roof+.007,-.312,.064,.054,.165)
                box(ink,k*.606,roof+.007,1.189,.064,.054,.165)
        if not far:
            for j in range(3):
                box(alloy,0,hood-.265-.046*j,-L-.028,.88,.014,.015)
            for k in [-1,1]:
                box(ink,0,.453,k*(L+.043),.506,.146,.039)
                box(ivory,0,.453,k*(L+.069),.466,.1,.019)
                box(shade('224ea3'),-.206*k,.453,k*(L+.081),.039,.098,.01)
                for j in range(6):box(ink,(j-2.5)*.05,.453,k*(L+.081),.028,.051,.003)
                box(metal,0,hood-.126,k*(L+.047),.122,.046,.023)
            if van:
                for k in [-1,1]:
                    box(glass,k*.367,1.525,L-.122,.658,.551,.101,.042,rx=-.219)
                box(ink,0,1.505,L-.115,.021,.662,.06,rx=-.219)
            else:
                box(ink,0,H-.015,B+.046,1.353,.04,.22)
                box(red,0,H-.025,B+.163,.418,.026,.015)
        obj=p.finish(name+('Lejos' if far else 'Chasis'),root)
        if far and BLENDER: obj.hide_viewport=True;obj.hide_render=True
    for k in [-1,1]:
        for j in [-1,1]:
            p=Part();wheel(p,0,0,0,r,k,[6,8,5][i])
            ob=p.finish(name+('I' if k<0 else 'D')+('F' if j<0 else 'T'),root)
            ob.location=xyz((k*(w-.058),r,j*axle))


def person(name,pos,second):
    root=group(name,pos)
    skin=shade('b46741' if second else 'e2a06d')
    hair=shade('35202a' if second else '472b23')
    cloth=mat('Tela'+name,'e64e35' if second else '169e96',.83)
    pants=shade('4e7189' if second else '253753')
    # Body and face. One object per articulated section, pivot at the joint.
    p=Part()
    p.oval(pants,[(0,.775,0,.149,.106),(0,.816,0,.185,.126),(0,.961,0,.16,.111)])
    p.oval(cloth,[(0,.903,0,.194,.138),(0,.932,0,.188,.132),(0,1.04,0,.165,.117),(0,1.256,-.012,.202,.139),(0,1.346,0,.224,.108),(0,1.405,0,.106,.08)])
    p.tube(skin,(0,1.37,0),(0,1.526,-.015),.069)
    p.tube(ivory,(0,1.39,0),(0,1.415,0),.087,12,.079)
    gold=shade('eab161')
    leather=shade('523b32')
    if second:
        # Contrast bands follow the fabric around the ribcage.
        for y,r,d in [(1.168,.192,.133),(1.115,.182,.128)]:
            p.oval(ivory,[(0,y,-.008,r,d),(0,y+.021,-.009,r+.004,d+.002)],16)
        p.box(gold,0,.92,-.14,.055,.032,.01)
    else:
        p.box(shade('9b4e2f'),0,1.139,.182,.304,.425,.183,.068)
        p.box(leather,0,1.24,.249,.289,.027,.063,.01)
        p.box(shade('d38b4e'),0,1.061,.271,.252,.161,.079,.03)
        p.box(ivory,0,1.094,.313,.066,.039,.007)
        for k in (-1,1):
            p.tube(leather,(k*.105,1.027,.1),(k*.129,1.114,-.106),.015,7)
            p.tube(leather,(k*.129,1.114,-.106),(k*.13,1.247,-.13),.019,7)
            p.tube(leather,(k*.13,1.247,-.13),(k*.13,1.383,-.079),.019,7)
            p.tube(leather,(k*.13,1.383,-.079),(k*.123,1.329,.148),.019,7)
            p.box(gold,k*.13,1.21,-.141,.038,.03,.013)
            p.box(gold,k*.11,1.218,.286,.012,.043,.009)
        p.box(ivory,0,1.229,-.153,.068,.015,.006)
    body=p.finish(name+'Torso',root,(0,.882,0))
    pivot=(0,1.477,-.01)
    p=Part()
    p.oval(skin,[(0,1.47,-.075,.034,.044),(0,1.496,-.043,.065,.086),
        (0,1.55,-.024,.091,.108),(0,1.584,-.019,.098,.114),
        (0,1.613,-.014,.096,.114),(0,1.67,-.002,.097,.126),
        (0,1.707,.002,.083,.101),(0,1.734,.011,.057,.071)],16)
    p.oval(skin,[(0,1.551,-.135,.015,.014),(0,1.56,-.141,.017,.021),
                 (0,1.6,-.127,.011,.009)],8)
    lips=shade('8e402f' if second else '934934')
    p.egg(lips,0,1.525,-.131,.022,.005,.004,8)
    p.egg(hair,0,1.693,.013,.112,.076,.137,14)
    p.egg(hair,0,1.617,.068,.099,.098,.066)
    shine=shade('513238' if second else '634130')
    if second:
        p.egg(hair,0,1.748,.097,.074,.076,.082)
        p.tube(gold,(0,1.722,.084),(0,1.734,.084),.075,14)
    else:
        for i in range(6):
            p.egg(shine if i==3 else hair,(i-2.5)*.028,1.699+.019*sin(i*.88),-.086,.04,.038,.052,8)
    for k in (-1,1):
        p.egg(skin,k*.096,1.565,.0,.017,.033,.019,7)
        p.tube(lips,(0,1.524,-.133),(k*.027,1.529,-.126),.003,6,.0016)
        p.egg(hair,k*.089,1.643,.007,.018,.062,.066,8)
        p.tube(hair,(k*.017,1.614,-.128),(k*.057,1.619,-.107),.006,7,.005)
        p.tube(hair,(k*.057,1.619,-.107),(k*.073,1.612,-.088),.005,6,.002)
        if second:
            p.tube(shine,(k*.091,1.654,-.057),(k*.099,1.522,-.033),.013,7,.004)
            p.egg(gold,k*.106,1.528,0,.008,.015,.008,7)
            p.egg(gold,k*.046,1.59,-.133,.042,.034,.012,12)
            p.egg(glass,k*.046,1.59,-.136,.039,.031,.013,12)
            p.tube(gold,(k*.084,1.6,-.133),(k*.104,1.59,0),.003,7)
            p.tube(alloy,(k*.025,1.603,-.147),(k*.043,1.611,-.146),.0014,6)
            if k>0:p.box(gold,0,1.598,-.138,.029,.005,.004)
        else:
            p.egg(ivory,k*.041,1.588,-.119,.017,.008,.007,8)
            p.egg(hair,k*.039,1.587,-.126,.007,.008,.003,8)
            p.egg(ivory,k*.039-.002,1.59,-.129,.002,.002,.001,5)
            p.tube(hair,(k*.094,1.639,-.034),(k*.093,1.562,-.031),.011,6,.005)
    p.finish(name+'Cabeza',body,pivot,(0,.882,0))
    # The low detail head shares the neck pivot with the detailed one.
    p=Part()
    p.egg(skin,0,1.599,-.019,.101,.132,.122,7)
    p.egg(hair,0,1.69,.019,.113,.083,.139,7)
    if second:p.egg(hair,0,1.748,.097,.074,.076,.082,6)
    if not BLENDER:p.finish(name+'CabezaLejos',body,pivot,(0,.882,0))
    for k,side in [(-1,'I'),(1,'D')]:
        hip=(k*.097,.855,0);knee=(k*.105,.476,-.014)
        shoulder=(k*.211,1.318,0);elbow=(k*.276,1.022,.026)
        p=Part()
        p.oval(pants,[(hip[0],.887,0,.093,.103),(hip[0],.782,0,.096,.116),(k*.104,.598,-.016,.079,.086),(knee[0],.454,-.013,.064,.065)],10)
        th=p.finish(name+'Muslo'+side,body,hip,(0,.882,0))
        p=Part()
        p.oval(pants,[(knee[0],.509,-.014,.063,.071),(knee[0],.371,.004,.069,.081),(knee[0],.185,.018,.049,.054),(knee[0],.13,.017,.05,.058)],10)
        p.tube(ivory,(knee[0],.12,.017),(knee[0],.163,.017),.053,9)
        p.box(ivory,knee[0],.035,-.054,.133,.066,.275,.023)
        p.box(shade('d7dcd5'),knee[0],.084,-.057,.128,.09,.265,.035)
        p.box(cloth,knee[0],.097,.031,.13,.057,.082)
        for j in range(3):p.box(ivory,knee[0],.131,-.057-j*.026,.069,.006,.009)
        p.box(rub,knee[0],.012,-.056,.13,.021,.268,.009)
        p.finish(name+'Pierna'+side,th,knee,hip)
        p=Part()
        p.tube(skin,shoulder,elbow,.061,10,.045)
        p.egg(cloth,*shoulder,.084,.084,.092)
        p.tube(cloth,shoulder,(k*.256,1.166,.013),.086,10,.076)
        p.tube(ivory,(k*.254,1.179,.013),(k*.256,1.161,.013),.077,10,.078)
        arm=p.finish(name+'Brazo'+side,body,shoulder,(0,.882,0))
        p=Part()
        p.tube(skin,(k*.276,1.05,.026),(k*.278,.787,-.048),.046,9,.032)
        p.egg(skin,k*.278,.742,-.064,.038,.077,.046,8)
        p.egg(skin,k*.259,.752,-.101,.02,.039,.023,6)
        if k<0:p.tube(ink,(k*.278,.81,-.044),(k*.278,.84,-.034),.039,8)
        if k<0:p.box(metal,-.316,.825,-.04,.015,.04,.041,.006)
        p.finish(name+'Mano'+side,arm,elbow,shoulder)


def street():
    root=group('Paseo',(0,0,4))
    timber=[shade(x) for x in ['aa592f','cd8245','b96838']]
    green=shade('254a4c')
    p=Part()
    for i in range(5):p.box(timber[i%3],0,.448,-.204+i*.102,1.89,.047,.087,.009)
    for i in range(4):p.box(timber[(i+1)%3],0,.56+i*.108,.25+.023*i,1.89,.087,.052,.009,.202)
    for x in [-.73,.73]:
        p.box(green,x,.389,0,.064,.079,.558,.012)
        for k in [-1,1]:
            p.tube(green,(x,.03,k*.227),(x,.392,k*.128),.036,8)
            p.box(green,x,.016,k*.227,.112,.032,.112)
        p.tube(green,(x,.365,.238),(x,.928,.365),.034,8)
        p.tube(green,(x,.383,-.204),(x,.644,-.168),.022,8)
        p.tube(green,(x,.644,-.168),(x,.644,.287),.026,8)
        for j in range(4):p.tube(metal,(x,.56+j*.108,.211+j*.023),(x,.56+j*.108,.231+j*.023),.013,7)
    p.finish('Banco',root)
    p=Part()
    for y,h,r,m in [(0,.106,.184,ink),(.105,.74,.205,green),(.728,.769,.228,metal),(.765,.79,.193,ink),(.935,.978,.235,green)]:
        p.tube(m,(0,y,0),(0,h,0),r,16)
    for j in range(16):
        t=tau*j/16
        p.tube(timber[j%3],(.203*cos(t),.13,.203*sin(t)),(.203*cos(t),.712,.203*sin(t)),.026,6)
    for k in [-1,1]:p.tube(green,(k*.178,.762,0),(k*.178,.953,0),.023)
    p.finish('Papelera',root).location=xyz((1.38,0,0))
    p=Part();c=shade('79c7ba');leather=shade('833d27')
    # Step-through scooter with sprung seat, fork, apron, mirrors and grab rail.
    for z in [-.653,.624]:
        p.tube(rub,(-.073,.245,z),(.073,.245,z),.244,20)
        p.tube(metal,(-.083,.245,z),(.083,.245,z),.173,20)
        p.tube(alloy,(-.089,.245,z),(.089,.245,z),.139,16)
        p.tube(ink,(-.098,.245,z),(.098,.245,z),.068,12)
    p.box(c,0,.264,-.04,.399,.108,.863,.041)
    p.box(ink,0,.327,-.047,.36,.025,.707)
    p.oval(c,[(0,.297,.471,.205,.28),(0,.416,.468,.268,.421),(0,.595,.465,.251,.421),(0,.698,.435,.194,.371),(0,.733,.433,.168,.294)],16)
    p.oval(leather,[(0,.699,.396,.173,.342),(0,.772,.404,.2,.4),(0,.829,.466,.172,.315)],14)
    p.oval(c,[(0,.295,-.353,.197,.114),(0,.597,-.51,.242,.105),(0,.804,-.501,.211,.085),(0,.945,-.417,.159,.059)])
    for k in [-1,1]:
        p.tube(alloy,(k*.112,.243,-.655),(k*.112,.667,-.501),.031)
        p.tube(ink,(k*.14,.028,.286),(k*.106,.311,.377),.018)
        p.tube(metal,(k*.203,1.026,-.426),(k*.295,1.24,-.482),.012)
        p.egg(ink,k*.295,1.24,-.482,.076,.054,.028)
        p.egg(amber,k*.171,.807,-.547,.035,.056,.031)
        p.tube(metal,(k*.173,.704,.624),(k*.165,.783,.885),.015)
        p.egg(ivory,k*.252,.491,.494,.021,.037,.234)
    p.tube(metal,(-.166,.783,.885),(.166,.783,.885),.015)
    p.egg(c,0,.459,-.673,.14,.079,.267)
    p.tube(ink,(-.361,1.015,-.412),(.361,1.015,-.412),.035)
    p.egg(c,0,1.016,-.422,.237,.099,.111)
    p.tube(metal,(0,1.029,-.438),(0,1.029,-.559),.102,16)
    p.tube(white,(0,1.029,-.56),(0,1.029,-.58),.081,16)
    p.box(red,0,.58,.881,.178,.081,.051,.023)
    p.box(ivory,0,.449,.912,.187,.126,.024)
    p.tube(metal,(.178,.207,.406),(.178,.26,.914),.045)
    p.finish('Boreal',root).location=xyz((-1.63,0,0))
if PASEO:
    sys.path.insert(0,str(BASE/'scripts'))
    from paseo import build
    build(Part,group,shade)
else:
    car(0,'Cala','e14938')
    car(1,'Serra','477891')
    car(2,'Pinar','18a699')
    person('Alex',(-1,0,-3.3),False)
    person('Ona',(0,0,-3.3),True)
    street()

# Keep the offline game export independent of native Blender scene organization.
if not BLENDER:
    glb.save(BASE/'assets'/f'{title}.glb',title)
else:
    bpy.context.view_layer.update()
    for a in bpy.data.screens['Layout'].areas if 'Layout' in bpy.data.screens else []:
        if a.type=='VIEW_3D':
            a.spaces.active.shading.color_type='MATERIAL'
            a.spaces.active.overlay.show_overlays=False
            a.spaces.active.region_3d.view_distance=14
    if bpy.context.window and 'Layout' in bpy.data.workspaces:
        bpy.context.window.workspace=bpy.data.workspaces['Layout']
    bpy.ops.wm.save_as_mainfile(filepath=str(target),compress=True)
