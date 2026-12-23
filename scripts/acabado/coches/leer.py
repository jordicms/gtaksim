"""Lee un GLB sin dependencias, solo numpy, y deja sus mallas con su matriz."""
import json,struct,numpy as np
TIPO={5121:np.uint8,5123:np.uint16,5125:np.uint32,5126:np.float32};ANCHO={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
def abre(f):
    b=open(f,'rb').read();n=struct.unpack('<I',b[12:16])[0]
    return json.loads(b[20:20+n]),b[20+n+8:]
def lee(j,b,i):
    a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];t=TIPO[a['componentType']];k=ANCHO[a['type']]
    o=v.get('byteOffset',0)+a.get('byteOffset',0);s=v.get('byteStride',0);z=np.dtype(t).itemsize*k
    if s and s!=z:return np.stack([np.frombuffer(b,t,k,o+q*s) for q in range(a['count'])])
    return np.frombuffer(b,t,a['count']*k,o).reshape(-1,k)
def matriz(n):
    if 'matrix' in n:return np.array(n['matrix'],float).reshape(4,4).T
    m=np.diag([*n.get('scale',[1,1,1]),1.]).astype(float)
    if 'rotation' in n:
        x,y,z,w=n['rotation'];r=np.eye(4)
        r[:3,:3]=[[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]];m=r@m
    m[:3,3]=n.get('translation',[0,0,0])
    return m
def mallas(f):
    j,b=abre(f);N=j['nodes'];W={}
    def baja(i,m):
        W[i]=m=m@matriz(N[i])
        for c in N[i].get('children',[]):baja(c,m)
    for r in j['scenes'][j.get('scene',0)]['nodes']:baja(r,np.eye(4))
    padre={c:i for i,n in enumerate(N) for c in n.get('children',[])}
    return [dict(nodo=padre[i],nombre=N[padre[i]]['name'],mat=j['materials'][p['material']]['name'],M=W[i],
        P=lee(j,b,p['attributes']['POSITION']).astype(float),N=lee(j,b,p['attributes']['NORMAL']).astype(float),
        U=lee(j,b,p['attributes']['TEXCOORD_0']).astype(float),I=lee(j,b,p['indices']).reshape(-1,3).astype(int))
        for i,n in enumerate(N) if 'mesh' in n for p in j['meshes'][n['mesh']]['primitives']]
def imagen(f,mat,ranura):
    """Bytes de la textura de un material: 'color' o 'brillo'."""
    j,b=abre(f);p=next(m for m in j['materials'] if m['name']==mat)['pbrMetallicRoughness']
    t=p['baseColorTexture' if ranura=='color' else 'metallicRoughnessTexture']['index']
    v=j['bufferViews'][j['images'][j['textures'][t]['source']]['bufferView']];o=v.get('byteOffset',0)
    return b[o:o+v['byteLength']]
