import {rasante} from './viario/d1/rasante.js'
import {trinchera,enTrinchera} from './viario/d8/rasante.js'
import {desnivel} from './viario/c9/rasante.js'
import {subida,cercaGimeno} from './viario/e2/rasante.js'
import {nivelParreta,cercaObra} from './viario/n340/nivel.js'
import {conSierra,conParreta} from './viario/ap7/relieve.js'
import {conTunel} from './campo/tunel.js'
import {rasante as nivelMontornes,cercaMontornes} from './viario/h2/rasante.js'
import {bajoCalzada} from './calleviva/lecho.js'
import {sinEspigon} from './viario/d2/rasante.js'
import {sinEntrante} from './viario/d5/rasante.js'
import {terraplen} from './viario/c8/terraplen.js'
import {innLevel,montornesLevel} from './bancales.js'
import {ladera} from './viario/h3/ladera.js'
import {desertProfile} from './desert.js'
import {suspended,openCourt,groundFoot,serraWings} from './civic.js'
// Local metric frame. +X seaward, -Z along the coast towards Voramar.
export const diff=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b))
export const yaw=(a,b)=>Math.atan2(b[0]-a[0],a[1]-b[1])
export const move=(p,a,d,r=0)=>[p[0]+Math.sin(a)*d+Math.cos(a)*r,p[1]-Math.cos(a)*d+Math.sin(a)*r]
export const bearing = 49*Math.PI/180
export function project({lat,lon}){
  const n=(lat-40.04734)*111036, e=(lon-.06961)*85335
  return [e*Math.cos(bearing)-n*Math.sin(bearing),-n*Math.cos(bearing)-e*Math.sin(bearing)]
}
export const hotel=project({lat:40.05743,lon:.08472}), church=project({lat:40.05519,lon:.06456})
export const clamp=(n,a,b)=>Math.max(a,Math.min(n,b))
export function random(seed=7){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
export function rect(x,z,w,d){return [[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]]}
export function lineX(points,z){
  let i=0,end=points.length
  while(i<end){
    const mid=(i+end)>>1
    if(points[mid][1]<z)i=mid+1
    else end=mid
  }
  if(i===points.length)return points.at(-1)[0]
  if(!i)return points[0][0]
  const a=points[i-1],b=points[i],x0=a[0],z0=a[1]
  return x0+(b[0]-x0)*(z-z0)/(b[1]-z0)
}
export function segment(x,z,a,b){
  const ax=a[0],az=a[1],dx=b[0]-ax,dz=b[1]-az
  const t=clamp(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz||1),0,1)
  const px=ax+dx*t,pz=az+dz*t
  return {x:px,z:pz,t,d:Math.hypot(x-px,z-pz),yaw:Math.atan2(dx,-dz)}
}
// Lo mismo que segment(...).d<r, sin hacer la cuenta entera cuando está lejos.
export function roza(x,z,a,b,r){
  const ax=a[0],az=a[1],bx=b[0],bz=b[1],m=r+1e-6
  if(ax<bx?x<ax-m||x>bx+m:x<bx-m||x>ax+m)return false
  if(az<bz?z<az-m||z>bz+m:z<bz-m||z>az+m)return false
  const dx=bx-ax,dz=bz-az
  const t=clamp(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz||1),0,1)
  const u=x-(ax+dx*t),v=z-(az+dz*t)
  return Math.abs(u)<r&&Math.abs(v)<r&&Math.hypot(u,v)<r
}
export function nearRoad(roads,x,z,filter=()=>true){
  let best={d:Infinity}
  for(const r of roads)if(filter(r))for(let i=1;i<r.p.length;i++){
    const s=segment(x,z,r.p[i-1],r.p[i])
    if(s.d<best.d)best={...s,r}
  }
  return best
}
export function collides(p,x,z,r){
  let inside=false
  for(let i=0,j=p.length-1;i<p.length;j=i++){
    const a=p[i],b=p[j]
    if((a[1]>z)!=(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])inside=!inside
    if(r>0&&roza(x,z,a,b,r))return true
  }
  return inside
}
// Lo mismo, con las esquinas seguidas en una tabla: n esquinas desde la posición `en`.
function dentro(d,en,n,x,z,r){
  let inside=false
  const fin=en+n*2,m=r+1e-6
  for(let i=en,j=fin-2;i<fin;j=i,i+=2){
    const ax=d[i],az=d[i+1],bx=d[j],bz=d[j+1]
    if((az>z)!=(bz>z)&&x<(bx-ax)*(z-az)/(bz-az)+ax)inside=!inside
    if(!(r>0)||(ax<bx?x<ax-m||x>bx+m:x<bx-m||x>ax+m)||(az<bz?z<az-m||z>bz+m:z<bz-m||z>az+m))continue
    const dx=bx-ax,dz=bz-az
    const t=clamp(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz||1),0,1)
    const u=x-(ax+dx*t),v=z-(az+dz*t)
    if(Math.abs(u)<r&&Math.abs(v)<r&&Math.hypot(u,v)<r)return true
  }
  return inside
}
// Las esquinas de lo que hay en cada índice. El índice no guarda el polígono: así los
// obstáculos del plano se pueden tirar al acabar la carga. Mientras se carga, la tabla es
// una para todos, con cada polígono una vez (`abrePozo`); fuera de ahí, cada índice lleva
// la suya.
const TROZO=1<<16
let comun=null
const pozo=propio=>({trozos:[],libre:TROZO,donde:new WeakMap(),propio})
export function abrePozo(){comun=pozo(false)}
export function cierraPozo(){comun=null}
function echa(a,p){
  let en=a.donde.get(p)
  if(en===undefined){
    const n=p.length*2
    if(a.libre+n>TROZO){a.trozos.push(a.propio?[]:new Float64Array(Math.max(TROZO,n)));a.libre=0}
    const d=a.trozos.at(-1);en=(a.trozos.length-1)*TROZO+a.libre
    for(let i=0;i<p.length;i++){d[a.libre+i*2]=p[i][0];d[a.libre+i*2+1]=p[i][1]}
    a.libre+=n;a.donde.set(p,en)
  }
  return en
}
// Hay un centenar de índices, y casi todos repiten los mismos edificios. Con una ficha y
// una lista por casilla pasaban de 40 MB en el teléfono: van en tablas seguidas.
const VACIA=-2147483648
const busca=(key,claves)=>{
  let h=Math.imul(key,0x9e3779b1)>>>0&claves.length-1
  while(claves[h]!==key&&claves[h]!==VACIA)h=h+1&claves.length-1
  return h
}
const casillas=(p,item,apunta)=>{
  let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity
  for(const [x,z] of p){if(x<left)left=x;if(x>right)right=x;if(z<top)top=z;if(z>bottom)bottom=z}
  for(let i=Math.floor(left/40);i<=Math.floor(right/40);i++)
    for(let j=Math.floor(top/40);j<=Math.floor(bottom/40);j++)apunta(i+10000*j,item)
  return [left,right,top,bottom]
}
export function buildingIndex(buildings){
  const huecos=new Map(),medidas=[],formas=[],donde=[],quien=[],agua=comun??pozo(true)
  const apunta=(key,item)=>{donde.push(key);quien.push(item)}
  function insert(p,holes){
    const item=formas.length/2,[left,right,top,bottom]=casillas(p,item,apunta)
    formas.push(echa(agua,p),p.length);if(holes?.length)huecos.set(item,holes)
    // Caja por exceso, en metros enteros: ocupa mucho menos que con decimales.
    medidas.push(Math.floor(left),Math.ceil(right),Math.floor(top),Math.ceil(bottom))
  }
  for(const building of buildings){
    if(suspended(building)||openCourt(building))continue
    const wings=serraWings(building)
    if(wings)for(const p of wings)insert(p)
    else insert(groundFoot(building),building.holes)
  }
  const cajas=Int32Array.from(medidas),n=donde.length
  // Tabla de casillas: `orden` dice cuál hay en cada sitio, y `desde` y `hasta`, su trozo de `lista`.
  let tam=8;while(tam<n*2)tam*=2
  const claves=new Int32Array(tam).fill(VACIA),cuantas=new Uint32Array(tam)
  let usadas=0
  for(let k=0;k<n;k++){const h=busca(donde[k],claves);if(claves[h]===VACIA){claves[h]=donde[k];usadas++}cuantas[h]++}
  // Muchos edificios comparten casilla: se deja del tamaño justo.
  let justo=8;while(justo<usadas*2)justo*=2
  const orden=new Int32Array(justo).fill(VACIA),desde=new Uint32Array(justo),hasta=new Uint32Array(justo),lista=new Uint32Array(n)
  let en=0
  for(let h=0;h<tam;h++)if(claves[h]!==VACIA){const q=busca(claves[h],orden);orden[q]=claves[h];desde[q]=hasta[q]=en;en+=cuantas[h]}
  for(let k=0;k<n;k++)lista[hasta[busca(donde[k],orden)]++]=quien[k]
  return pregunta(agua.propio?agua.trozos.map(d=>Float64Array.from(d)):agua.trozos,Uint32Array.from(formas),huecos.size?huecos:null,cajas,orden,desde,hasta,lista)
}
// Aparte, para que la respuesta no retenga las listas con que se hizo el índice.
const pregunta=(trozos,formas,huecos,cajas,orden,desde,hasta,lista)=>(x,z,r=1.2)=>{
  // Lo que queda más lejos que el radio no puede tocar. El margen absorbe el redondeo.
  const reach=r+1e-6
  for(let i=Math.floor((x-r)/40);i<=Math.floor((x+r)/40);i++)
    for(let j=Math.floor((z-r)/40);j<=Math.floor((z+r)/40);j++){
      const h=busca(i+10000*j,orden)
      for(let q=desde[h];q<hasta[h];q++){
        const k=lista[q],c=k*4
        if(x>=cajas[c]-reach&&x<=cajas[c+1]+reach&&z>=cajas[c+2]-reach&&z<=cajas[c+3]+reach&&dentro(trozos[formas[k*2]>>>16],formas[k*2]&TROZO-1,formas[k*2+1],x,z,r)
          &&!huecos?.get(k)?.some(o=>collides(o,x,z,0)&&o.every((v,e)=>segment(x,z,v,o[(e+1)%o.length]).d>r)))return true
      }
    }
  return false
}
export const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
export const coast=[[-160,-2650],[-45,-1840],[25,-1690],[44,-1460],[46,-1160],[59,-780],[72,-645],[65,-310],[39,-115],[41,80],[62,245],[128,518],[180,810],[181,1080],[240,1460],[304,1820],[404,2110],[563,2560],[706,3010],[861,3440],[990,3920]]
export const sites=[
 ['Torre de Sant Vicent',[0,0]],['L’Almadrava',[41,-648]],['Hotel Voramar',hotel],
 ['Sant Tomàs',church],['Santa Àgueda',[-1431,-180]],['E. I. Doloretes',[-675,-292]],
 ['Estació',[-945,421]],['Aquarama',[-1244,806]],['El Palmerar',[-294,3197]],['Els Terrers',[137,1000]],['Heliòpolis',[633,2860]],['Les Vil·les',[5,-1260]],['Els Dolors',[-858,-138]]
]
export const limits=[-5880,1360,-3880,5250]
export function inside([x,z],margin=0){
  return x>limits[0]+margin&&x<limits[1]-margin&&z>limits[2]+margin&&z<limits[3]-margin
}
export function convert(city){
 if(!city?.elements||city.remark)throw Error('Datos OSM incompletos')
 const roads=[],buildings=[],water=[],parks=[],pools=[],places=structuredClone(sites)
 const round=p=>project(p).map(v=>Math.round(v*10)/10)
 for(const e of city.elements){
   const t=e.tags||{},p=(e.geometry||e.members?.flatMap(m=>m.geometry||[])||(e.lat?[e]:[])).filter(Boolean).map(round)
   if(!p.length||!p.some(a=>inside(a,-180)))continue
   const c=p.reduce((a,b)=>a.map((v,k)=>v+b[k]/p.length),[0,0])
   const label=(t.name||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
   for(const [i,re] of [[4,/santa agueda/],[5,/doloretes|martinez tarrega/],[8,/palmerar/],[2,/voramar/]]){
     if(re.test(label)&&(t.amenity==='school'||t.amenity==='kindergarten'||t.tourism==='hotel')&&dist(c,sites[i][1])<550)places[i][1]=c
   }
   if(e.type!=='way'||p.length<2)continue
   if(t.natural==='coastline')water.push(...p)
   if(t.highway&&/^(residential|living_street|unclassified|tertiary|secondary|primary|trunk|motorway|service|pedestrian|cycleway|footway|path)(_link)?$/.test(t.highway)){
    const walk=/pedestrian|cycleway|footway|path/.test(t.highway)
    if(t.oneway==='-1')p.reverse()
    const privateWay=['private','no'].includes(t.access)||t.motor_vehicle==='no'||t.motorcar==='no'
    roads.push({one:['-1','1','yes','true'].includes(t.oneway)||t.junction==='roundabout',kind:t.highway,name:t.name||t.ref||(walk?'Passeig':'Benicàssim'),walk:walk||privateWay,p,w:clamp(parseFloat(t.width)||Number(t.lanes)*3.3||(walk?3.6:t.highway==='service'?4.2:/trunk|primary|motorway/.test(t.highway)?10:7),walk?2:4.4,18)})
   }
   if(p.length<4||dist(p[0],p.at(-1))>.2)continue
   p.pop()
   if(t.leisure==='swimming_pool')pools.push(p)
   else if(t.leisure==='park')parks.push(p)
   else if(t.building&&t.building!=='no'&&!collides(p,0,0,5)){
     const h=clamp(parseFloat(t.height)||Number(t['building:levels'])*3.1||({apartments:18,hotel:15,garage:3,church:15,house:6}[t.building]||7),2,100)
     buildings.push({p,h,villa:c[0]>-55&&c[1]<-535,site:dist(c,church)<24?3:dist(c,hotel)<28?2:null})
   }
 }
 if(roads.length<100||buildings.length<100||nearRoad(roads,0,0,r=>!r.walk).d>185)throw Error('Cobertura insuficiente')
 const shore=[]
 for(const pt of water.sort((a,b)=>a[1]-b[1]))if((!shore.length||pt[1]-shore.at(-1)[1]>6))shore.push(pt)
 return {real:true,roads,buildings,parks,pools,sites:places,shore:shore.length>30?shore:coast,date:city.osm3s?.timestamp_osm_base}
}
export function terrain(tiles){
 const cs=Math.cos(bearing),sn=Math.sin(bearing)
 const index=new Map(tiles?.map(t=>[t.x+2048*t.y,t.heights]))
 return (x,z)=>{
  const lat=40.04734+(-z*cs-x*sn)/111036,lon=.06961+(x*cs-z*sn)/85335
  const u=(lon+180)/360*524288-.5,v=(1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)*262144-.5
  const i=Math.floor(u),j=Math.floor(v)
  const at=(a,b)=>index.get((a>>8)+2048*(b>>8))?.[(a&255)+(b&255)*256]||0
  return ((1-u+i)*at(i,j)+(u-i)*at(i+1,j))*(1-v+j)+((1-u+i)*at(i,j+1)+(u-i)*at(i+1,j+1))*(v-j)
 }
}

// Restore the upper walk and the lower boardwalk lost when smoothing the
// shoreline. Approximate relative heights, not a surveyed elevation profile.
export function terrersRise(x,z){
 if(z<=1400||z>=1742||x< -337||x> -130)return 0
 const ease=n=>n<=0?0:n>=1?1:n*n*(3-2*n)
 const d=x+185.6+.106*(z-1540)
 const along=ease((z-1400)/116)*ease((1742-z)/130)
 const toBeach=ease((46-d)/27.5)
 return 2.77*along*toBeach*ease((d+126)/96)
}
// Smoothed DEM on the coastal plain, blended into mean sea level across the beach.
export function elevation(map){
 const grid=map.grid
 if(!grid)return ()=>0
 // Exclude the sharp outline of breakwaters from the inland grade.
 const profile=[]
 for(let z=-2400;z<=4100;z+=10){
   let total=0,weight=0
   for(let k=-13;k<=13;k++){
     const w=14-Math.abs(k)
     total+=w*lineX(map.shore,z+10*k);weight+=w
   }
   profile.push([total/weight,z])
 }
 const smooth=grid.map((row,j)=>row.map((v,i)=>{
   if(!j||!i||j===grid.length-1||i===row.length-1)return v/10
   let sum=0
   for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++)sum+=grid[j+b][i+a]*(b?1:2)*(a?1:2)
   return sum/160
 }))
 const surface=(x,z)=>{
   const u=clamp((x+9100)/50,0,225.999),v=clamp((z+7050)/50,0,272.999)
   const i=Math.floor(u),j=Math.floor(v)
   const row=k=>smooth[k][i]*(1-u+i)+smooth[k][i+1]*(u-i)
   return row(j)*(1-v+j)+row(j+1)*(v-j)
 }
 // Restore the surveyed summit lost to the smoothed elevation grid. Taper
 // the correction to zero well before the lower switchbacks and the CV-147.
 const peak=map.sites?.[21]?.[1]
 const lift=peak&&map.sites[21][0]==='el Bartolo'?730-surface(...peak):0
 // Both pools at Bonterra share the flat terrace in front of the café.
 const bonterra=map.pools?.some(p=>p[0][0]===-571.8&&p[0][1]===-1004.3)
 // Aquarama's terraces follow the pools even in the raw elevation
 // model used to measure changes due to the mountain road alone.
 const parque=map.pools?.some(p=>p[0][0]===-1030.2&&p[0][1]===1148.3)
 const enlace=map.roads?.some(r=>r.id===170245644)
 const via=map.roads?.some(r=>r.id===23972586)
 const antiguaVia=map.roads?.some(r=>r.id===24031304)
 const sala=map.roads?.some(r=>r.id===23945576)
 const kart=map.roads?.some(r=>r.id===26183195)
 const frares=map.pools?.some(p=>p[0][0]===-779.6&&p[0][1]===883.2)
 const poolCourts=map.roads?.some(r=>r.id===297971729)
 const montecasim=map.roads?.some(r=>r.id===297971759)
 // La malla de 50 m diluye el bancal de la piscina del Azahar. Conservar
 // un borde llano más allá del vaso en las celdas trianguladas de 6 m.
 const azahar=map.pools?.some(p=>p[0][0]===-204.9&&p[0][1]===-1883.2)
 const terraces=montornesLevel(map.roads||[])
 const mountain=desertProfile(map.roads||[],(x,z)=>{
   let h=surface(x,z)
   if(lift&&x< -4880&&z<160){
     const u=clamp(1-Math.hypot(x-peak[0],z-peak[1])/440,0,1)
     h=Math.min(730,h+lift*u*u*(3-2*u))
   }
   const costa=lineX(map.shore,z)
   const inland=Math.max(0,costa-x-24-(frares?sinEspigon(x,z)+sinEntrante(x,z,costa):0))
   // Keep the seafront grade modest despite rooftops in the coarse surface model.
   const transition=clamp((inland-380)/510,0,1)
   const beachBlend=clamp(inland/42,0,1)
   const grade=Math.max(0,lineX(profile,z)-x-24)*.009*beachBlend*beachBlend*(3-2*beachBlend)
   let value=grade+terrersRise(x,z)+(Math.min(h,inland*.035+Math.max(0,inland-1500)*.235)-grade)*transition*transition*(3-2*transition)
   if(enlace&&x< -1067&&z>466&&z<720)value=rasante(x,z,value)
   if(via&&enTrinchera(x,z))return trinchera(x,z,value)
   if(enlace&&x< -1067&&z>466&&z<720)return value
   if(antiguaVia&&x>18&&x<180&&z> -1851&&z< -1752)return value+desnivel(x,z)
   if(antiguaVia&&x> -498&&x< -382&&z< -1528&&z>=-1620)return value+terraplen(x,z)
   if(x< -2800&&z>2990&&z<3290)return terraces(x,z,value)
   // Level dance floor between the bar, raised terrace and sculpture.
   // Return to the road grade beyond the screen and service entrance.
   if(sala&&x> -1086&&x< -1028&&z>977&&z<1049){
     const u=clamp(Math.min((x+1086)/11,(-1028-x)/16,(z-977)/14,(1049-z)/15),0,1)
     // The park starts twelve metres before this bed ends. Carry the
     // level on to its decks, or the road jumps at the shared corner.
     value+=(30.51-value)*u*u*(3-2*u)
     if(!parque||z<=1037)return value
   }
   // The park has three decks. The pools, hedges and flumes meet on
   // level ground. Keep the two descents between their surveyed rims.
   if(parque&&x> -1104&&x< -824&&z>1037&&z<1284){
     const u=clamp(Math.min((x+1104)/17,(-824-x)/26,(z-1037)/25,(1284-z)/43),0,1)
     const a=clamp((x+1049)/15,0,1),b=clamp((x+910)/41,0,1)
     // Fuera del seto del parque, el camino del sur baja en 95 m y no en 15.
     const e=clamp((z-1229.5-(x+1053)*.273)/3,0,1),l=clamp((x+1085)/95,0,1)
     const salto=1.48*((1-e)*a*a*(3-2*a)+e*l*l*(3-2*l))
     const bed=29.97-salto-5.29*b*b*(3-2*b)
     const park=value+(bed-value)*u*u*(3-2*u)
     // The changing rooms stand on a short level shelf, parallel to
     // the service road, below the path that leads to the picnic area.
     const c=clamp(Math.min((x+915)/13,(-868-x)/11,(z-1228)/14,(1270-z)/14),0,1)
     return park+(26-park)*c*c*(3-2*c)
   }
   // One level for the café, pit roof, stairs and lookout. Fade back
   // into the slope on both ends of the track and before the road.
   if(kart&&x> -1278&&x< -1176&&z>776&&z<839){
     const u=clamp(Math.min((x+1278)/25,(-1176-x)/24,(z-776)/20,(839-z)/10),0,1)
     return value+(33.36-value)*u*u*(3-2*u)
   }
   // The lanes, veranda and pool sit on the same garden terrace.
   // Return to the road grade before the entrance on Carrer dels Frares.
   // A levante el bancal acaba antes de la senda de Ferrocarril.
   if(frares&&x> -843&&x< -753.5&&z>822&&z<922){
     const u=clamp(Math.min((x+843)/12,(-753.5-x)/14,(z-822)/21,(922-z)/19),0,1)
     return value+(21.82-value)*u*u*(3-2*u)
   }
   // Three rows of courts share the terrace below the pool. Without
   // this bed the DEM buries one end of each glass screen in the ground.
   if(poolCourts&&x> -650&&x< -575&&z> -78&&z<4){
     const u=clamp(Math.min((x+650)/14,(-575-x)/16,(z+78)/12,(4-z)/12),0,1)
     const bed=11.14-(x+613)*.003-(z+35)*.005
     return value+(bed-value)*u*u*(3-2*u)
   }
   // A single 50 m DEM cell spans both petrol stations, cutting a
   // six-metre cross-slope through the two canopies. Keep the N-340's
   // longitudinal grade and join its level apron to the two banks.
   if(montecasim&&x> -1140&&x< -1040&&z> -579&&z< -437){
     // Como en el MDT05 del IGN, el talud del pueblo cae entre las gasolineras y las
     // casas de Santa Àgueda: junto a la Vinya acaba en X −1057, y el cruce queda en
     // el terreno. Más al sur sigue el borde de la calle hasta los −1040 de Montecasim.
     const k=clamp((-526-z)/18,0,1),pie=Math.min(-1040,-1050.6+(z+555.6)*.175)
     const borde=pie+(-1057-pie)*k*k*(3-2*k),ancho=20+Math.max(-7,(borde+1040)/2)
     const u=clamp(Math.min((x+1140)/24,(borde-x)/ancho,(z+579)/36,(-437-z)/32),0,1)
     const bed=33.98-(z+510)*.036-(x+1086)*.008
     return value+(bed-value)*u*u*(3-2*u)
   }
   if(bonterra&&x> -613&&x< -519&&z> -1051&&z< -951){
     const gap=Math.hypot(Math.max(0,Math.abs(x+566)-22),Math.max(0,Math.abs(z+1001)-25))
     const t=Math.max(0,1-gap/24)
     return value+(6.236-value)*t*t*(3-2*t)
   }
   if(!azahar||x< -244||x> -146||z< -1919||z> -1826)return value
   const gap=Math.hypot(Math.max(0,Math.abs(x+195)-20),Math.max(0,Math.abs(z+1873)-17))
   const t=Math.max(0,1-gap/28)
   return value+(6.51-value)*t*t*(3-2*t)
 })
 const llanura=ladera(map.roads||[],innLevel(map.roads||[],mountain))
 if(!map.roads?.some(r=>r.id===101972181))return llanura
 const suelo=conTunel(conParreta(conSierra(llanura,surface)))
 const montornes=map.roads.some(r=>r.id===24271364)&&nivelMontornes(suelo,mountain.corridor)
 // `lecho` es el terreno al pie de los muros. Lo usa la malla del suelo.
 return Object.assign((x,z)=>{
   if(montornes&&cercaMontornes(x,z))return montornes(x,z)
   const h=suelo(x,z)
   return cercaGimeno(x,z,0)?subida(x,z,h):cercaObra(x,z)?nivelParreta(x,z,h):h
 },suelo,{lecho:(x,z)=>(montornes&&cercaMontornes(x,z)?montornes(x,z):cercaObra(x,z)?nivelParreta(x,z,suelo(x,z)):(suelo.lecho??suelo)(x,z))-bajoCalzada(x,z),natural:suelo})
}
// Look ahead in metres, including across short links of the polyline.
export function ahead(path,i,q,reach){
 let aim=[q.x,q.z]
 for(let j=i+1;j<path.length;j++){
   const d=dist(aim,path[j])
   if(d>reach)return aim.map((v,k)=>v+(path[j][k]-v)*reach/d)
   reach-=d;aim=path[j]
 }
 return aim
}
