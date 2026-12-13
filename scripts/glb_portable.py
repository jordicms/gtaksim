"""Small glTF writer for the same convex lofts when Blender is unavailable."""
from math import sqrt
import json, struct

class Vector(tuple):
    def __add__(self,v): return Vector(a+b for a,b in zip(self,v))
    def __sub__(self,v): return Vector(a-b for a,b in zip(self,v))
    def __rmul__(self,f): return Vector(f*a for a in self)
    def dot(self,v): return sum(a*b for a,b in zip(self,v))
    def normalized(self): return (1/sqrt(self.dot(self)))*self
    def cross(self,v):
        x,y,z=self;a,b,c=v
        return Vector((y*c-z*b,z*a-x*c,x*b-y*a))
    def orthogonal(self): return self.cross((1,0,0) if abs(self[0])<.9 else (0,1,0))

materials={}
nodes=[]
meshes=[]
roots=[[],[]]
buf=bytearray()
views=[]
access=[]
def mat(name,col,rough,metal):
    materials[name]=dict(name=name,pbrMetallicRoughness=dict(baseColorFactor=col,metallicFactor=metal,roughnessFactor=rough))
    return name

class Node:
    def __init__(self,name,pos,parent=None):
        self.data=dict(name=name,translation=list(pos))
        self.index=len(nodes)
        nodes.append(self.data)
        if name.endswith('Lejos'):
            if not name.endswith('CabezaLejos'):
                self.data['translation']=parent.data['translation']
            roots[1].append(self.index)
        elif parent is None: roots[0].append(self.index)
        else: parent.data.setdefault('children',[]).append(self.index)
    @property
    def location(self): return self.data['translation']
    @location.setter
    def location(self,val): self.data['translation']=list(val)
def array(data,index=False):
    while len(buf)%4:buf.append(0)
    offset=len(buf)
    if index:buf.extend(struct.pack('<%dH'%len(data),*data))
    else:
        for v in data:buf.extend(struct.pack('<3f',*v))
    views.append(dict(buffer=0,byteOffset=offset,byteLength=len(buf)-offset,target=34963 if index else 34962))
    ac=dict(bufferView=len(views)-1,componentType=5123 if index else 5126,count=len(data),type='SCALAR' if index else 'VEC3')
    if not index:
        rounded=list(struct.iter_unpack('<3f',buf[offset:]))
        ac.update(min=list(map(min,zip(*rounded))),max=list(map(max,zip(*rounded))))
    access.append(ac)
    return len(access)-1
def part(p,name,parent,pivot,origin):
    ob=Node(name,Vector(pivot)-Vector(origin),parent)
    vs=[Vector(pt)-Vector(pivot) for pt in p.v]
    ns={};faces=[]
    for f,m,s,center in zip(p.f,p.m,p.s,p.centers):
        a,b,c=[vs[i] for i in f[:3]]
        n=(b-a).cross(c-a).normalized()
        if n.dot(a-center+Vector(pivot))<0:
            f=f[::-1];n=-1*n
        if s:
            for j in f:ns[j]=ns.get(j,Vector((0,0,0)))+n
        faces.append((f,m,s,n))
    primitives=[]
    for m in dict.fromkeys(p.m):
        vertices=[];normals=[];ids=[];lut={}
        for f,material,s,n in faces:
            if material!=m:continue
            local=[]
            for j in f:
                normal=ns[j].normalized() if s else n
                key=(j,normal)
                if key not in lut:
                    lut[key]=len(vertices);vertices.append(vs[j]);normals.append(normal)
                local.append(lut[key])
            for i in range(1,len(f)-1): ids.extend((local[0],local[i],local[i+1]))
        primitives.append(dict(material=list(materials).index(m),attributes=dict(POSITION=array(vertices),NORMAL=array(normals)),indices=array(ids,True)))
    ob.data['mesh']=len(meshes)
    meshes.append(dict(name=name+'Mesh',primitives=primitives))
    return ob
def save(path,title):
    doc=dict(asset=dict(version='2.0',generator='Brisa / '+title),scene=0,
        scenes=[dict(name=name,nodes=indices) for name,indices in zip([title,'Distancia'],roots) if indices],
        nodes=nodes,meshes=meshes,materials=list(materials.values()),buffers=[dict(byteLength=len(buf))],bufferViews=views,accessors=access)
    js=json.dumps(doc,separators=(',',':'),allow_nan=False).encode()
    js+=b' '*(-len(js)%4)
    buf.extend(b'\0'*(-len(buf)%4))
    path.write_bytes(struct.pack('<4sIII4s',b'glTF',2,28+len(js)+len(buf),len(js),b'JSON')+js+struct.pack('<I4s',len(buf),b'BIN\0')+buf)
