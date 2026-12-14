"""INSPIRE BU 12028. Extract geometry and above-ground floors, discard addresses and IDs."""
import json, math, zipfile, xml.etree.ElementTree as ET
from math import sin, cos, tan, radians, degrees, sqrt
from functools import lru_cache

# Inverse Transverse Mercator, ETRS89 / UTM 31N, GRS80
a=6378137.
f=1/298.257222101
e=f*(2-f)
ep=e/(1-e)
k=.9996
e1=(1-sqrt(1-e))/(1+sqrt(1-e))
cs=cos(radians(49))
sn=sin(radians(49))
@lru_cache(maxsize=300000)
def project(x,y,zone=31):
    mu=y/k/(a*(1-e/4-3*e**2/64-5*e**3/256))
    p=mu+(3*e1/2-27*e1**3/32)*sin(2*mu)+(21*e1**2/16-55*e1**4/32)*sin(4*mu)+151*e1**3/96*sin(6*mu)+1097*e1**4/512*sin(8*mu)
    t=tan(p)**2
    c=ep*cos(p)**2
    n=a/sqrt(1-e*sin(p)**2)
    r=a*(1-e)/(1-e*sin(p)**2)**1.5
    d=(x-500000)/n/k
    lat=degrees(p-n*tan(p)/r*(d*d/2-(5+3*t+10*c-4*c*c-9*ep)*d**4/24+(61+90*t+298*c+45*t*t-252*ep-3*c*c)*d**6/720))
    lon=(zone*6-183)+degrees((d-(1+2*t+c)*d**3/6+(5-2*c+28*t-3*c*c+8*ep+24*t*t)*d**5/120)/cos(p))
    north=(lat-40.04734)*111036
    east=(lon-.06961)*85335
    return (round(east*cs-north*sn,1),round(-north*cs-east*sn,1))

def ring(el,zone=31):
    coords=iter(map(float,el.find('.//{*}posList').text.split()))
    pts=[]
    for x,y in zip(coords,coords):
        pt=project(x,y,zone)
        if not pts or pt!=pts[-1]:pts.append(pt)
    if pts and pts[0]==pts[-1]:pts.pop()
    return pts

def load(z):
    buildings,pools,refs=[],[],set()
    for name in z.namelist():
        pool=name.endswith('otherconstruction.gml')
        if not pool and not name.endswith('buildingpart.gml'):continue
        for _,el in ET.iterparse(z.open(name)):
            if not el.tag.endswith('}featureMember'): continue
            if pool:
                if el.findtext('.//{*}constructionNature')!='openAirPool':continue
            else:
                levels=int(el.findtext('.//{*}numberOfFloorsAboveGround') or 0)
                if levels<1:continue
            assert '25831' in el.find('.//*[@srsName]').get('srsName')
            for poly in el.findall('.//{*}PolygonPatch')+el.findall('.//{*}Polygon'):
                ext=poly.find('{*}exterior')
                if ext is None:continue
                p=ring(ext)
                if len(p)<3:continue
                if pool:pools.append(p);continue
                if abs(sum(x*b-a*y for (x,y),(a,b) in zip(p,p[1:]+p[:1])))<3:continue
                rec={'p':p,'levels':levels,'h':round(3.1*levels+.35,1)}
                holes=[ring(h) for h in poly.findall('{*}interior')]
                if holes:rec['holes']=[h for h in holes if len(h)>2]
                buildings.append(rec)
                refs.add(el.findtext('.//{*}localId').split('_')[0])
            el.clear()
    print(len(refs),'referencias',len(buildings),'volúmenes',len(pools),'piscinas')
    return dict(buildings=buildings,pools=pools,refs=len(refs))

# Separate CP geometry. Never infer ownership, materials or property access from the land register.
def parcels(archive,zone=31):
    for name in archive.namelist():
        if not name.endswith('cadastralparcel.gml'):continue
        for _,el in ET.iterparse(archive.open(name)):
            if not el.tag.endswith('}CadastralParcel'): continue
            assert '258'+str(zone) in el.find('.//*[@srsName]').get('srsName')
            for poly in el.findall('.//{*}PolygonPatch'):
                p=ring(poly.find('{*}exterior'),zone)
                if len(p)>2:yield p
            el.clear()

if __name__=='__main__':
    with zipfile.ZipFile('data/A.ES.SDGC.BU.12028.zip') as archive:
        data=load(archive)
    with open('data/volumes.json','w') as dest:json.dump(data,dest,separators=(',',':'))
    with zipfile.ZipFile('data/A.ES.SDGC.CP.12028.zip') as archive:
        plots=list(parcels(archive))
    assert len(plots)>3800
    with open('data/plots.json','w') as f:json.dump(plots,f,separators=(',',':'))
    print(len(plots),'contornos de parcela')
