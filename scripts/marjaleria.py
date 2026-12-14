"""Light scenery visible from the aircraft, INSPIRE CP and BU for Castelló.
Retain only simplified building envelopes, pools and selected parcel boundaries.
No references, personal data, addresses, usages or ownership are exported.
"""
from pathlib import Path
import math
import sys
import json
import zipfile
import xml.etree.ElementTree as ET
from shapely import LineString,Polygon,box,prepare
from shapely.ops import unary_union
from catastro import parcels,ring

base=Path(sys.argv[1])
mapdata=json.loads(Path('data/benicassim.json').read_text())
pinar=json.loads(Path('data/pinar.json').read_text())
# Keep a clearance strip along the designed road, the airport fence, the
# built-up municipal area, the sea and the land immediately behind the stands.
frame=box(-880,4325,2350,7590)
shore=[p for p in mapdata['shore'] if p[1]>=4200]+pinar['shore']+[[2360,6770],[2460,6950],[2600,7250],[2810,7650]]
land=Polygon([[-1200,4100],*shore,[-1200,7650]])
axis=LineString([[909.1,4393.4],[1616,5955]])
field=Polygon(pinar['aerodrome'][0][1]).buffer(14)
exclude=unary_union([Polygon(mapdata['boundary']).buffer(6),axis.buffer(49),field])
cut=land.buffer(-22).intersection(frame).difference(exclude)
prepare(cut)
def rectangle(geom):
    p=list(geom.minimum_rotated_rectangle.exterior.coords)
    u,v=p[:2]
    width,depth=math.dist(u,v),math.dist(v,p[2])
    if min(width,depth)<1.9:return
    if max(width,depth)>112 or width*depth>3400:return
    a=math.atan2(v[1]-u[1],v[0]-u[0])
    x=(u[0]+p[2][0])/2
    z=(u[1]+p[2][1])/2
    return [round(x,1),round(z,1),round(a,3),round(width,1),round(depth,1)]

homes=[]
pools=[]
with zipfile.ZipFile(base/'BU.zip') as archive:
    for name in archive.namelist():
        pool=name.endswith('otherconstruction.gml')
        if not (pool or name.endswith('buildingpart.gml')):continue
        for _,el in ET.iterparse(archive.open(name)):
            if not el.tag.endswith('}featureMember'):continue
            if pool:
                if el.findtext('.//{*}constructionNature')!='openAirPool':continue
            else:
                levels=int(el.findtext('.//{*}numberOfFloorsAboveGround') or 0)
                if levels<1:continue
            assert '25830' in el.find('.//*[@srsName]').get('srsName')
            for poly in el.findall('.//{*}PolygonPatch')+el.findall('.//{*}Polygon'):
                ext=poly.find('{*}exterior')
                if ext is None:continue
                p=ring(ext,30)
                if len(p)<3 or not -880<p[0][0]<2350 or not 4325<p[0][1]<7590:continue
                shape=Polygon(p)
                if shape.area<(9 if pool else 22) or not shape.is_valid or not cut.contains(shape):continue
                rec=rectangle(shape)
                if rec:
                    if pool:pools.append(rec)
                    else:homes.append(rec+[levels])
            el.clear()
print(len(homes),'volúmenes y',len(pools),'piscinas',flush=True)
plots=[]
with zipfile.ZipFile(base/'CP.zip') as archive:
    for p in parcels(archive,30):
        if not -910<p[0][0]<2390 or not 4230<p[0][1]<7580:continue
        shape=Polygon(p)
        if not 210<shape.area<82000 or not shape.is_valid or not cut.contains(shape):continue
        simple=shape.simplify(1.35)
        plots.append([[round(x,1),round(z,1)] for x,z in list(simple.exterior.coords)[:-1]])
print(len(plots),'parcelas')
out={'homes':sorted(homes),'plots':sorted(plots),'pools':sorted(pools)}
Path('data/marjaleria.json').write_text(json.dumps(out,separators=(',',':'))+'\n')
