"""Extract georeferenced OSM features from the Valencia Geofabrik download. Run from project root."""
import osmium as osm,sys,json,math,collections
from shapely import Polygon,LineString,Point,union_all,polygonize,prepare
filename=sys.argv[1]
def xy(lon,lat):
  a=math.radians(49);x=(lon-.06961)*85335;y=(lat-40.04734)*111036
  return [round(x*math.cos(a)-y*math.sin(a),1),round(-x*math.sin(a)-y*math.cos(a),1)]
refs=set()
for r in osm.FileProcessor(filename,osm.osm.RELATION):
 if r.tags.get('admin_level')=='8' and ('benic' in r.tags.get('name','').lower() or r.tags.get('ine:municipio')=='12028'):
  print(r.id,r.tags.get('name'))
  if 'benicàssim' in r.tags.get('name','').lower() or 'benicasim' in r.tags.get('name','').lower() or r.tags.get('ine:municipio')=='12028':
   refs.update(m.ref for m in r.members if m.type=='w' and m.role!='inner')
out=[];bound=[];pois=[];locs=[]
for e in osm.FileProcessor(filename,osm.osm.NODE|osm.osm.WAY).with_locations():
 t=e.tags
 if e.is_node():
  if not t or not (-.04<e.lon<.122 and 40.005<e.lat<40.123):continue
  name=t.get('name','')
  if name and (t.get('place') or t.get('tourism') or t.get('amenity') in ['place_of_worship','townhall'] or t.get('natural')=='peak'):locs.append([name,xy(e.lon,e.lat)])
  kind=next((k for k in ('highway','natural','amenity','barrier') if t.get(k) in ('crossing','tree','street_lamp','bench','drinking_water','waste_basket','bus_stop','bollard','traffic_signals')),None)
  if kind:pois.append([t[kind],xy(e.lon,e.lat)])
  continue
 if len(e.nodes)<2:continue
 if e.id not in refs and not set(dict(t)).intersection(['highway','natural','landuse','barrier','leisure','waterway','railway']):continue
 try:
  if e.id not in refs and not (-.048<e.nodes[0].lon<.128 and 39.998<e.nodes[0].lat<40.124):continue
  p=[xy(n.lon,n.lat)for n in e.nodes]
 except osm.InvalidLocationError:continue
 if e.id in refs:bound.append(LineString(p))
 out.append([e.id,{k:v for k,v in t if k in ['highway','footway','natural','landuse','barrier','leisure','amenity','waterway','railway','name','surface','width','oneway','lanes','access','junction','motor_vehicle','sidewalk','bridge','tunnel','layer','cycleway','crossing']},p])
poly=max(polygonize(bound).geoms,key=lambda p:p.area)
print(poly.bounds,poly.area,flush=True)
zone=poly.buffer(85);prepare(zone)
roads=[];grounds=[];walls=[];shore=[];tracks=[]
for id,t,p in out:
 line=LineString(p)
 if t.get('natural')=='coastline':shore.append(p)
 if not zone.intersects(line):continue
 if 'highway' in t:roads.append([id,t,p])
 if t.get('railway')=='rail' or t.get('waterway')in ['stream','river','canal','drain']:tracks.append([t.get('railway','river'),p])
 if t.get('barrier') in ['retaining_wall','wall','hedge','fence','city_wall','guard_rail']:walls.append([t['barrier'],p])
 if p[0]==p[-1] and len(p)>3:
  kind=t.get('landuse')or t.get('leisure')or t.get('natural')
  if kind and kind!='swimming_pool':grounds.append([kind,p[:-1]])
data=dict(boundary=list(poly.simplify(1).exterior.coords),roads=roads,surfaces=grounds,walls=walls,shore=shore,tracks=tracks)
for key,t in [('pois',pois),('names',locs)]:data[key]=[[k,p]for k,p in t if zone.contains(Point(p))]
print({k:len(v)for k,v in data.items()},collections.Counter(k for k,p in data['pois']),collections.Counter(k for k,p in grounds))
json.dump(data,open('data/region.json','w'),separators=(',',':'),ensure_ascii=False)
