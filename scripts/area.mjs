import {clamp,dist,segment,lineX,inside} from '../src/geo.js'
const round=v=>Math.round(v*100)/100
export function area(map,src){
 const {boundary,roads,walls,surfaces,tracks,pois,shore}=src
 map.boundary=boundary
 map.shore=[...map.shore,...shore.flat().filter(([x,z])=>z<-2100&&z>-4100||z>3800&&z<5480)].sort((a,b)=>a[1]-b[1]).filter((p,i,l)=>!i||p[1]>l[i-1][1])
 map.roads=[]
 const grid=new Map()
 const key=([x,z])=>Math.floor(x/20)+10000*Math.floor(z/20)
 function insert(a,b,r){
   const n=Math.ceil(dist(a,b)/12)
   for(let j=0;j<=n;j++){
    const k=key(a.map((x,i)=>x+(b[i]-x)*j/n))
    if(!grid.has(k))grid.set(k,[])
    grid.get(k).push([a,b,r])
   }
 }
 for(const [id,t,p]of roads){
   const kind=t.highway
   if(!/^(residential|living_street|unclassified|tertiary|secondary|primary|trunk|motorway|service|pedestrian|cycleway|footway|path|track|steps|raceway)(_link)?$/.test(kind))continue
   const walk=/pedestrian|cycleway|footway|path|track|steps|raceway/.test(kind)||['private','no'].includes(t.access)||t.motor_vehicle==='no'
   const trail=/path|track|steps/.test(kind)
   const w=clamp(parseFloat(t.width)||Number(t.lanes)*3.3||(trail?kind==='track'?3.2:1.55:kind==='cycleway'?2.15:walk?2.75:kind==='service'?4.2:/trunk|primary|motorway/.test(kind)?10:7),walk?1:4.4,18)
   const r={id,one:['-1','1','yes','true'].includes(t.oneway)||t.junction==='roundabout',kind,name:t.name||(walk?'Passeig':'Benicàssim'),walk,p:t.oneway==='-1'?p.reverse():p,w,surface:t.surface,sidewalk:t.sidewalk}
   map.roads.push(r)
   if(!walk||kind==='cycleway')for(let j=1;j<p.length;j++)insert(p[j-1],p[j],r)
 }
 const nearest=p=>{
   let d=50,best
   for(let j=-1;j<2;j++)for(let k=-1;k<2;k++)for(const [a,b,r]of grid.get(key(p)+j+k*10000)||[]){
    const q=segment(...p,a,b)
    if(q.d<d){best={...q,r};d=q.d}
   }
   return best
 }
 map.crossings=[]
 for(const [kind,p]of pois)if(kind==='crossing'){
   const q=nearest(p)
   if(!q||q.r.walk||q.d>1.3||q.r.name.includes('Ferrandis')&&p[1]>396&&p[1]<1045)continue
   if(map.crossings.some(([x,z])=>dist(p,[x,z])<3))continue
   map.crossings.push([round(q.x),round(q.z),round(q.yaw),q.r.w])
 }
 map.features=pois.filter(([k])=>k!=='crossing')
 map.walls=walls
 map.tracks=tracks
 map.surfaces=surfaces.filter(([k])=>/^(wood|orchard|forest|grass|garden|farmland|scrub|grassland|park|pitch|playground|sand|beach|water|bare_rock|scree|wetland|construction|allotments|dog_park)$/.test(k))
 const extra=['Urbanització Montemolino','Urbanització Montornés','Urbanització el Refugi','Urbanització La Parreta','Urbanització Les Palmes','Desert de les Palmes','el Bartolo','la Ratlla','Agulles de Santa Àgueda','Bola del món']
 for(const name of extra){
  const found=src.names.find(([n])=>n===name)
  if(found)map.sites.push([name.replace('Urbanització ',''),found[1]])
 }
 console.log('Cobertura',map.sites.length,map.crossings.length,map.walls.length,map.surfaces.length)
}
