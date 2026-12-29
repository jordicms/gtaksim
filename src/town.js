import {responde} from './trazado/cinta.js'
import {correCoche,correPieza,dejoPieza} from './viario/corridos.js'
import {costera} from './viario/n340/costeraIds.js'
import {arbolado} from './arboladoCasco.js'
import {chocanCasco} from './cascoPiezas.js'
import {bulevard} from './parcelasB4/accesoBulevard.js'
import {montornesPlan} from './montornes.js'
import {miradorPlan} from './miradores.js'
import {parquePlan} from './parque.js'
import {salaPlan} from './sala.js'
import {kartPlan} from './kart.js'
import {ocioPlan} from './ocio.js'
import {navesPlan} from './naves.js'
import {oliverMetgePlan} from './viario/oliverMetge.js'
import {fontSenyorPlan} from './viario/fontSenyor.js'
import {torresPlan} from './torres.js'
import {gualPlan} from './gual.js'
import {aquaticPlan} from './aquatic.js'
import {clotPlan} from './clot.js'
import {salinesPlan} from './salines.js'
import {estacioPlan} from './estacio.js'
import {buildingIndex,dist,segment,rect} from './geo.js'
import {streetType,laneWidth,pavedLane,byBodolz,bySequiota,bySegarra,byColon,byAlbeniz,byCubells,byDesert,byTarrega,byCamins,bySanguesa,byOliveres} from './streets.js'

// Projected outline of OSM way 800511864, missing from the cadastral solids.
// Its east wall follows the station forecourt. The same polygon stops the GT.
export const station=[[-1560.18,6.72],[-1557.81,-15.06],[-1556.39,-14.92],[-1554.39,-33.46],
 [-1553.88,-38.07],[-1557.5,-38.45],[-1557.2,-41.25],[-1562.09,-41.76],[-1564.57,-18.97],[-1567.27,5.98]]
export const streetCycles=[[-951.92,75.71,-.041,'#cb3c2a',true],[-869.42,286.64,.13,'#258599',false],[-1071.36,220.96,.008,'#363435',false]]
// The glass screens and the furniture share a footprint. Use the same
// origin and tangent for the renderer and for both collision modes.
export const llauradors={x:-1154.22,z:150.83,yaw:-1.74,span:16.48,depth:2.12,bays:7}
export const barrel=[-1153.44,149.18]
export const caminsPots=[[-1131.41,-55.77],[-1132.81,-56.35],[-1134.2,-56.93]]
export const ecoPlants=[[-1035.09,-9.6],[-1036.31,-10.52]]
export const barberaPosts=[[-863.84,-73.49],[-865.68,-73.63],[-867.51,-73.78],[-869.33,-73.92]]
export const desertPots=[[-1053.78,223.39],[-1157.81,167.52]]
// Las matas del Passatge del Sagrat Cor, leídas en la ortofoto con un metro de
// margen. Que estén en maceteros es estimado.
export const sagratPots=[[-937.4,299.2],[-937.6,302.5],[-942.6,327.4]]
export const workshopFence={x:-1381.09,z:402.57,yaw:-Math.PI/2,span:15.42}
export {bulevard}
export const core=(x,z)=>x> -871&&x< -816&&z>164&&z<170||
  x> -1002&&x< -905&&z> -277&&z< -224||
  x> -1047&&x< -1018&&z> -290&&z< -270||x> -815&&x< -797&&z> -134&&z< -101||
  x> -1572&&x< -1547&&z> -49&&z<12||x> -1496&&x< -1370&&z> -271&&z< -244

// Shared by the visual model and the pedestrian/vehicle collision index.
export const plaza={
 palms:[[-987.5,-257.6],[-987.1,-261],[-981.8,-257.1],[-981.4,-260.5]],
 benches:[[-985,-255.72,Math.PI-.09],[-984.3,-261.15,-.09],[-965,-244,Math.PI/2],[-964.5,-255,Math.PI/2],[-912.2,-246,-Math.PI/2]],
 // Bancos de ladrillo y palmeras del lado de Pérez Bayer, medidos en la foto y en el mapa.
 ladrillo:[[-919.8,-257,1.33],[-921.9,-254.9,1.33]],
 // Pies del toldo de la tarima, en la vista aérea.
 toldo:[[-930.51,-234.72],[-924.11,-248.47],[-915.97,-246.39],[-921.03,-234.68]],
 datileras:[[-917.3,-236.3,8.6],[-913.6,-242.3,7.4],[-917.2,-239.8,7],[-914.1,-248.2,6.6]],
 lamps:[[-981.4,-255.3],[-988.75,-261.55],[-996.9,-252.7],[-965.75,-257],[-912.85,-237.9]],
 fountain:[-990.85,-259.6]
}
export const schoolGate=[-1413.84,-247.57,-Math.PI-Math.atan2(1.3,11)]
export const parterre=[[-1041.4,-276.4],[-1038.7,-279.2],[-1024.2,-275.7],[-1021.7,-274.1]]
export const planters=[[-927.8,-265.9],[-922,-266.7],[-914.5,-269.1]]
function rotated(x,z,yaw,w,d){
 const c=Math.cos(yaw),s=Math.sin(yaw)
 return rect(0,0,w,d).map(([u,v])=>[x+c*u+s*v,z-s*u+c*v])
}
export const localPoint=({a,b,l})=>(t,d)=>[a[0]+((b[0]-a[0])*t-(b[1]-a[1])*d)/l,a[1]+((b[1]-a[1])*t+(b[0]-a[0])*d)/l]
// Lo que separa a cada mueble del siguiente.
const HOLGURA={tree:.9,lamp:.37,post:.16,bench:1.03},deja=(type,p,gap)=>dejoPieza(type,p,q=>Math.max(.94,gap+(HOLGURA[q]??.3)))
// Shared by the renderer and the choice of a clear camera position.
export function* lampSites(r,a,b,l){
 if(r.walk||r.w<6||l<8||a[0]<-2180||costera.has(r.id)||/trunk|motorway/.test(r.kind))return
 const point=localPoint({a,b,l})
 for(let j=7;j<l;j+=41)yield point(j,r.w*.5+1)
}

// Additional bay width outside the mapped driving lane.
export function bayWidth(r,z,side){
 // The two one-way sections run away from the same crossing. The
 // parking remains along the even numbers on both stretches.
 if(byCamins(r))return side<0||z> -35.1?1.91:0
 if(bySanguesa(r))return r.id===170564754&&side>0?0:1.93
 if(byOliveres(r)){
   // Al sur del paso inferior la batería sigue por todo el borde del olivar.
   // Al norte del cruce los coches van en línea al oeste (ortofoto del PNOA).
   if(side>0)return z> -118.8&&z< -64.3||z> -57.4?4.8:z> -160&&z< -146?1.9:0
   return z>=-118.8?1.96:0
 }
 if(byTarrega(r))return 1.93
 if(byCubells(r)){
   if(r.id===23970101&&z>=144&&z<145.5)return 0
   return (r.id===23970080||r.id===23977154)&&side>0?0:1.88
 }
 if(byColon(r)||byAlbeniz(r))return 1.94
 if(bySequiota(r))return Math.sign(side)===(r.id===23957522?1:-1)?1.96:0
 if(byBodolz(r)){
   // Entre Desert e Il·lustració se aparca a los dos lados.
   if(r.id===24020082)return side<0&&z>228&&z<242?2.03:z>252&&z<353&&(side>0||z<297)?2.03:0
   return 2.03
 }
 if(r.id===23911143&&z> -230&&side<0)return 2.08
 if(r.id===23970425&&side<0&&z< -242)return 2.06
 if(r.id===46581987&&side<0&&z> -615)return 1.99
 // Évian, junto a la plaza de les Corts: fila en línea al sur (ortofoto del PNOA).
 if(r.id===374568960&&side<0&&z>336&&z<343)return 2.05
 return 0
}

// Distances along each straight, in metres from the first survey point.
// Use the party walls and gaps between entrances for the planting pits.
// The kerbs are shared with the navigation and collision calculations.
// Plazas en batería del olivar, cada 2,72 m, con huecos. `sin`: las de los contenedores y la 4, por donde se llega a pie al 23.
const olivar=(a,b,sin=[])=>Array.from({length:b-a},(_,i)=>a+i).filter(i=>i*7%12<7&&!sin.includes(i)).map(i=>+(7.6+i*2.72).toFixed(2))
function frontageRow(r,a,k){
 // Quatre Camins narrows past the hotel. Leave space by the garage
 // doors and the three pots on the approach to Les Oliveres.
 if(byCamins(r)){
   const cars=a[0]===-1002.1?(k>0?[22.3,28.35,33.99,54.35,71.24]:[10.31,16.9,22.72,31.2]):
     a[0]===-1071.2&&k<0?[25.3,31.15,37.28,60.7]:[]
   return {cars,trees:[],lamps:[]}
 }
 if(bySanguesa(r)){
   if(r.id===170564754)return k>0?
     {cars:[],trees:[],lamps:[]}:
     // Ante el solar de la nave, entre X -1111 y -1143, no hay árboles; sí una farola.
     {cars:[11.2,17.05,23.2,31.7,38.23,44.22,55.47,61.92],trees:[8,63.26,73.5],lamps:[18]}
   const cars=a[0]!==-1008.4?[]:k>0?[12.43,18.3,32.24,39.13,55.1]:[18.7,25.24,31.27,37.82,54.1]
   return {cars,trees:[],lamps:[]}
 }
 if(byOliveres(r)){
   if(a[0]===-1127)return k>0?
     {cars:[7.6,10.32,13.04,18.48,29.36,32.08,46.56],across:true,trees:[],lamps:[],posts:[46.7,48.5,50.3]}:
     {cars:[7.4,13.91,31.77,49.19],trees:[],lamps:[7.05,24.27]}
   if(a[0]===-1142.9)return k>0?
     {cars:olivar(0,40,[4,26,27]),across:true,trees:[],lamps:[32.74,63.31,102.2],benches:[11.85,43.12,82.08],posts:[4.8,6.52,8.24]}:
     {cars:[8.13,27.73,39.03,48.94,62.45,69.92,88.39,94.08,101.89],trees:[],lamps:[25,66.58,108.13]}
   if(a[0]===-1111.5&&k>0)return {cars:[7.6,13.05,18.5,23.95,29.4],trees:[],lamps:[]}
   if(a[0]===-1170.9)return {cars:k>0?olivar(0,27):[27,33.2,40.5,58],across:k>0,trees:[],lamps:[]}
   return {cars:[],trees:[],lamps:[]}
 }
 // There are two short arms behind the mesón. The street level changes
 // from a loading bay to parallel parking outside the residential doors.
 if(byCubells(r)){
   const row=cars=>({trees:[],lamps:[],cars})
   if(r.id===23970080)return row(a[0]===-1168.3?(k<0?[14.6,20.86,31.29,37.28]:[]):[])
   if(r.id===23977154)return row(k>0?[]:[13.8,20.32,33.2])
   if(a[0]===-1180.2)return row(k>0?[]:[8.7,14.4])
   if(a[0]===-1158.1)return row([])
   if(a[0]===-1134.8)return row(k>0?[8.7,14.9]:[10.5])
   if(a[0]===-1099.8)return row(k>0?[10.4,17.09,24.84,33.05,56.74,63.14,73.81,80.52]:[12.4,19.37,30.73,36.76,55.25,61.34,67])
   return row([])
 }
 if(byTarrega(r)){
   const cars=a[0]===-931.1?(k>0?[8.36,20.41,26.6,33.8,39.83]:[9.55,15.93,24.63,31.26,38.38]):
     a[0]===-879.6?(k>0?[22.12,28.46,36.23,42.4]:[18.5,24.2,32,39.6]):
     a[0]===-804.6?(k>0?[9.6,16.3,25.9,31.78,44.13,56.94,63.85]:[10.5,22.5,28.66,35.88,47.78,53.42,61.31]):[]
   const posts=a[0]===-879.6&&k<0?[6.64,8.33,10.06]:a[0]===-931.1&&k<0?[49.91,51.58]:[]
   // Los hitos que parten las plazas de moto, dentro de la banda.
   return {cars,trees:[],lamps:[],posts,hitos:a[0]===-931.1&&k<0?[36,38.1,40.2]:[]}
 }
 // No parking on the through road at Desert. Leave the outdoor room
 // of La Barbacoa and the bookends of the glass shop visible on foot.
 if(byDesert(r)){
   if(a[0]===-1110.2)return k>0?
     {posts:[1.14,2.1,3.08],trees:[5.43,14.6,24.71,42.73,48.55,59.7,70.79,78.18],benches:[18.9,54.86],lamps:[],cars:[]}:
     {trees:[7.92,16.41,26.75,35.55,45.68,54.96,64.14,81.29],benches:[12.07,40.83],lamps:[],cars:[]}
   if(a[0]===-1146.7&&r.id===23911012)return {trees:k<0?[10.35,22.4]:[8.3,16.2,24.5],lamps:[],cars:[]}
   return {trees:[],lamps:[],cars:[]}
 }
 // At Segarra the seats alternate with tree pits on either side of the
 // central passage. Leave the bookshop and the canopy of Doma clear.
 if(bySegarra(r)){
   if(r.walk)return k>0?
     {trees:[5.6,14.2,22.4,31.1,40.5],lamps:[],benches:[10.3,18.3,35.8],cars:[]}:
     {trees:[5.23,17.92,27.2,37.8],lamps:[11.3,33.6],benches:[13.15,31.5,42],cars:[]}
   return k>0?
     {trees:[10.4,20.2,34.4,44.6,59.9,69.3],lamps:[],benches:[14.9,50.4],cars:[]}:
     {trees:[10.3,18.6,28,40.2,52.4,64.7],lamps:[22.7,46.3,69.3],benches:[14,30.2,55.8],cars:[]}
 }
 // Avoid the vehicle doors, the hotel garden and both café terraces.
 if(byColon(r)){
   if(a[0]===-991.7)return k>0?
     {trees:[],lamps:[16.4],cars:[8.4,15,36.5,42.4,54.1]}:
     {trees:[],lamps:[],cars:[6.5,34.9,58.4]}
   if(a[0]===-921.8)return {trees:[],lamps:[],cars:k>0?[10.5,17,28.5,35.9]:[9.9,29.3,36]}
   if(a[0]===-873.8)return {trees:[],lamps:k>0?[20.8]:[],cars:k>0?[9.6,16.5,46.5,53.1]:[9.8,16,24.6,32.2,52.4]}
   return {trees:[],lamps:[],cars:[]}
 }
 if(byAlbeniz(r)){
   if(a[0]===-993.6)return k>0?
     {trees:[11.5,24.5,39.2],lamps:[],cars:[8.1,28.4,42]}:
     {trees:[],lamps:[33.8],cars:[8.8,14.6,41.5]}
   if(a[0]===-928.5)return {trees:k>0?[9.2,21.1]:[],lamps:[],cars:k>0?[6.6,17.1,23.2]:[7.5,19.5]}
   if(a[0]===-875)return k>0?
     {trees:[5.5,17.1,29.2,37.1],lamps:[],cars:[13.6,34.4]}:
     {trees:[],lamps:[12.3,34.2],cars:[9.6,15.9,34.3]}
   return {trees:[],lamps:[],cars:[]}
 }
 if(r.id===23957522)return {trees:[],lamps:[],cars:k>0&&a[0]===-866.3?[10.5,16.51,46.1]:[]}
 if(r.id===23957692){
   if(k>0)return {trees:[],lamps:[],cars:[]}
   return a[0]===-866.3?
     {trees:[13.6,29.52,45.55],lamps:[],benches:[22.78,37.64],cars:[9.94,15.9,35.6]}:
     {trees:[6.05,19.37,33.15,51.58,67.18,80],lamps:[11,48.04],benches:[14.32,25.65,60.9],cars:[5.51,30.55,36.98,53.01,70.54,78]}
 }
 if(r.id===23957833&&a[0]===-1025.3)return k>0?
   {trees:[9.4,18.3,36.86,49,61.7,70.2],lamps:[14.8,53],cars:[19.2,48,66.2]}:
   {trees:[9,17,28.17,36.35,48.2,59.7,66.32],lamps:[13.4,43.32],cars:[12],isletas:[32,40]}
 if(r.id===23957833&&a[0]===-1121.5)return k>0?
   {trees:[10,22,39,48],lamps:[17.78,45.4],cars:[14,44]}:
   {trees:[12,29,44],lamps:[21.4],cars:[16.84,40.4]}
 if(r.id===24020081&&a[0]===-1094)return k>0?
   {trees:[10,23.5,38.3,44.9,57.5],lamps:[16,34.2],cars:[7,29.12,57.5]}:
   {trees:[10,17,26.67,41.7,57],lamps:[14,47],cars:[12.3,42.4,59.9]}
}
// Donde no cabe una farola en Sant Tomàs: el seto de una terraza, la llegada a Tropical Surf y el paso entre dos mesas.
const sinFarola=[[-962.87,-297.02],[-992.8,-59.67],[-973.19,-342.37]]
// Entradas de Marvic, Futur Cas, Macetas Pons y Asoko: un banco corrido las taparía.
const sinBanco=[[-962,-304],[-962.6,-300.5],[-990.4,-101.9],[-990,-106.9]]
// Avinguda de la Mediterrània: el pie de cada farola, por su sombra en la ortofoto. [Z]
const farolasEstacio=[-192.3,-168.8,-144.8,-122.9,-103,-77.7,-35.4,-14.9,4.4,24.8,45.3,67.3,87.7,110.1,131.2,153,169.3]
export function townPlan(map,obstacles,parked,height){
 const fixtures=[],streets=[],crossroads=[]
 if(!map.roads.some(r=>r.id===24883037))return {fixtures,streets}
 for(const [x,z,yaw] of streetCycles)obstacles.push({p:rotated(x,z,yaw,1.74,.412)})
 const {x:mx,z:mz,yaw:dir,span,depth}=llauradors
 obstacles.push({p:rotated(mx+(span*Math.cos(dir)+depth*Math.sin(dir))/2,
   mz+(depth*Math.cos(dir)-span*Math.sin(dir))/2,dir,span,depth)})
 const fence=workshopFence
 obstacles.push({p:rotated(fence.x,fence.z,fence.yaw,fence.span,.29)})
 obstacles.push({p:rect(...barrel,.72,.72)})
 for(const pot of [...desertPots,...caminsPots,...sagratPots])obstacles.push({p:rect(...pot,.684,.684)})
 for(const plant of ecoPlants)obstacles.push({p:rect(...plant,.502,.502)})
 for(const post of barberaPosts)obstacles.push({p:rect(...post,.14,.14)})
 const gate=bulevard
 for(const [u,v] of [[gate.left,-gate.opening],[gate.opening,gate.right]]){
   const t=(u+v)*.5
   obstacles.push({p:rotated(gate.x+t,gate.z+gate.slope*t,-Math.atan(gate.slope),v-u,.235)})
 }
 for(const k of [-1,1]){
   const u=k*gate.opening
   obstacles.push({p:rotated(gate.x+u,gate.z+gate.slope*u+.65,-Math.atan(gate.slope),.38,2.05)})
 }
 obstacles.push({p:station},{p:rotated(...schoolGate,8.35,.61)})
 for(const [x,z] of parterre)obstacles.push({p:rect(x,z,.55,.55)})
 for(const [x,z] of planters)obstacles.push({p:rect(x,z,.85,.85)})
 for(const p of chocanCasco())obstacles.push({p})
 for(const [x,z] of plaza.palms)obstacles.push({p:rect(x,z,.51,.51)})
 for(const [x,z] of plaza.datileras)obstacles.push({p:rect(x,z,.51,.51)})
 for(const b of plaza.ladrillo)obstacles.push({p:rotated(...b,2.1,.6)})
 for(const [x,z] of [...plaza.lamps,...plaza.toldo])obstacles.push({p:rect(x,z,.18,.18)})
 for(const bench of plaza.benches)obstacles.push({p:rotated(...bench,1.87,.55)})
 const [x,z]=plaza.fountain
 obstacles.push({p:rect(x-.99,z,3.12,3.75)})
 let indice
 const hit=(x,z,r)=>(indice??=buildingIndex(map.buildings.filter(({p:[[x,z]]})=>x> -1650&&x< -790&&z> -1190&&z<422).concat({p:station})))(x,z,r)
 for(const r of map.roads){
   if(r.walk&&!bySegarra(r))continue
   if(r.w!==laneWidth(r))r.w=laneWidth(r)
   const kind=pavedLane(r)?'shared':streetType(r)
   for(let i=1;i<r.p.length;i++){
     const a=r.p[i-1],b=r.p[i],l=dist(a,b)
     if(!l)continue
     if(a[0]< -792&&a[0]> -1620&&a[1]> -1190&&a[1]<410)crossroads.push({a,b,r})
     if(kind)streets.push({r,a,b,l,kind})
   }
 }
 // Add the new rows last, so the existing vehicle choices keep their
 // order and deterministic paint seeds across map revisions.
 const order=({kind})=>kind==='camins'||kind==='sanguesa'||kind==='oliveres'?5:kind==='desert'||kind==='tarrega'||kind==='cubells'?4:kind==='segarra'||kind==='colon'||kind==='albeniz'?3:kind==='sequiota'?2:kind==='bodolz'?1:0
 streets.sort((a,b)=>order(a)-order(b))
 // Cada árbol medido va al tramo de su calle que tiene más cerca.
 const medidos=new Map(streets.filter(t=>arbolado.some(q=>!q.z&&q.vias.includes(t.r.id))).map(t=>[t,[]]))
 for(const {vias,p} of arbolado)for(const [x,z,copa] of p){
   let mejor,menor=9
   for(const t of medidos.keys())if(vias.includes(t.r.id)){const h=segment(x,z,t.a,t.b);if(h.d<menor&&h.t>0&&h.t<1){menor=h.d;mejor={t,s:h.t*t.l,k:Math.sign((z-h.z)*(t.b[0]-t.a[0])-(x-h.x)*(t.b[1]-t.a[1]))||1}}}
   if(mejor)medidos.get(mejor.t).push({s:mejor.s,k:mejor.k,copa})
 }
 // Dónde caía el coche que se corre ante una puerta: los demás se reparten como si siguiera ahí.
 const eran=new Map()
 for(const tramo of streets){
   const {r,a,b,l,kind}=tramo,suyos=medidos.get(tramo),pelado=arbolado.find(q=>q.z&&q.vias.includes(r.id))?.z
   const dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l
   const pos=localPoint({a,b,l})
   if(r.id===23970425&&l>100)obstacles.push({p:[pos(7,-8.1),pos(107,-8.1),pos(107,-7.8),pos(7,-7.8)]})
   const despejado=responde(()=>(x,z,gap)=>!hit(x,z,gap)&&
     !map.crossings.some(p=>Math.hypot(p[0]-x,p[1]-z)<4.35+gap)&&
     !crossroads.some(q=>q.r!==r&&segment(x,z,q.a,q.b).d<q.r.w*.5+gap+.8))
   const clear=([x,z],gap)=>despejado(x,z,gap)
   const yaw=Math.atan2(dx,-dz)
   const offset=side=>r.w*.5+bayWidth(r,(a[1]+b[1])*.5,side)
   for(const k of [-1,1]){
     const edge=offset(k),bay=bayWidth(r,(a[1]+b[1])*.5,k)
     const row=frontageRow(r,a,k)
     const sites=[]
     if(bay&&!row)for(let t=6;t<=l-5;t+=6.3){
       const n=Math.floor(t/6.3)
       if(kind==='bodolz'?l>=20&&(n+(k>0?1:0))%4===1:n%6!==3&&n%11!==1)sites.push(t)
     }
     for(const de of row?row.cars:sites){
       const d=k*(edge-bay*.5),era=pos(de,d),t=de+correCoche(...era,1),p=pos(t,d)
       const across=row?.across
       const ends=across?[pos(t,d-2),p,pos(t,d+2)]:[pos(t-2,d),p,pos(t+2,d)]
       if(!ends.every(q=>clear(q,1.08))||parked.some(v=>dist(eran.get(v)??v.p,era)<(across?2.54:5.4)))continue
       const a=yaw+(across?k*Math.PI*.5:Math.PI),u=across?.94:2.14,v=across?2.14:.94
       parked.push({p,a,v:0,parked:true,seed:((parked.length*41+31)%97)/97})
       if(t!==de)eran.set(parked.at(-1),era)
       obstacles.push({parked:true,p:[pos(t-u,d-v),pos(t+u,d-v),pos(t+u,d+v),pos(t-u,d+v)]})
     }
     // Ante el colegio de la Comba la banda sur es del viario: farolas y árboles, tras ella.
     const combaSur=x=>x> -1470.8&&x< -1419.2||x> -1404.8&&x< -1377.2
     const bahia=t=>r.id===97410879&&k<0&&pos(t,0)[1]<-291.4||r.id===23970425&&k>0&&combaSur(pos(t,0)[0])?2.06:0
     function add(type,t,margin,gap,copa){
       // Una farola entre árboles medidos busca el hueco: la copa le tapaba la luz.
       if(type==='lamp'&&suyos){
         const en=t=>pos(t,k*(edge+margin+bahia(t))),sitio=en(t)
         if(!clear(sitio,gap)||deja(type,sitio,gap)||fixtures.some(o=>o.copa===undefined&&dist(o.p,sitio)<Math.max(.94,gap+o.gap)))return
         const libre=d=>Math.min(.1,...fixtures.filter(o=>o.copa!==undefined).map(o=>dist(o.p,en(t+d))-(o.copa||2.3)))
         for(const d of [0,1,-1,2,-2,3,-3,4,-4,5,-5,6,-6,7,-7,8,-8].filter(d=>sinFarola.every(p=>dist(p,en(t+d))>1.8)).map(d=>[d,libre(d)]).sort((a,b)=>b[1]-a[1]))if(poner(type,t+d[0],margin,gap))return
         return
       }
       if(type==='tree'&&(suyos&&copa===undefined||pelado&&pos(t,0)[1]>pelado[0]&&pos(t,0)[1]<pelado[1]))return
       // Un banco se corre un poco si ahí hay un árbol medido.
       const choca=suyos&&type==='bench'&&fixtures.some(o=>o.copa!==undefined&&dist(o.p,pos(t,k*(edge+margin)))<gap+o.gap+.1)
       if(choca||copa!==undefined){for(const d of [0,1.3,-1.3,2,-2,2.8,-2.8])if(!(type==='bench'&&sinBanco.some(p=>dist(p,pos(t+d,k*(edge+margin)))<1.6))&&poner(type,t+d,margin,gap,copa))return}
       else poner(type,t,margin,gap,copa)
     }
     function poner(type,t,margin,gap,copa){
       const bayNorth=bahia(t)
       // Keep the Femavi arrival clear of the relocated tree pit.
       if(bayNorth&&type==='tree'&&Math.abs(pos(t,0)[1]+305.82)<.5)t-=1.46
       if(bayNorth&&type==='lamp'&&Math.abs(pos(t,0)[1]+344.97)<.65)t+=2.09
       // El hito de la esquina del Trinquet ya ocupa ese sitio.
       if(r.id===97410879&&type==='lamp'&&dist(pos(t,k*(edge+margin)),[-961.8,-317.2])<.6)t+=.75
       const de=pos(t,k*(edge+margin+bayNorth)),p=correPieza(type,de)
       if(deja(type,de,gap))return
       // The next two corners already have the trees of Castelló.
       // At the southern end of Bodolz the illustrated row finishes
       // before the bend by the distillery.
       if(kind==='bodolz'&&(p[0]> -1029||p[1]>366))return
       if(!clear(p,gap)||fixtures.some(o=>dist(o.p,p)<Math.max(.94,gap+o.gap)))return
       if(kind==='estacio'&&k<0&&p[1]> -42&&p[1]<11)return
       // Viario B1: banda de aparcamiento en el lado oeste de Mediterrània.
       // Sin árboles ni farolas dentro de la banda (PNOA 2024-07).
       if(kind==='estacio'&&p[0]<pos(t,0)[0]&&(p[1]> -121&&p[1]< -45||p[1]>11&&p[1]<86))return
       // The alternating stone bench is part of the Melchor Zapata forecourt.
       if(kind==='tomas'&&type==='bench'&&dist(p,[-996.33,-20.57])<1.04)return
       fixtures.push({type,p,kind,k,yaw,gap,...copa&&{copa}})
       const size=type==='stone'?.32:type==='tree'?.24:type==='bench'?(kind==='segarra'?1.06:.53):type==='lamp'?.18:.12
       obstacles.push({p:rect(...p,size,size)})
       return true
     }
     for(const q of suyos??[])if(q.k===k)add('tree',q.s,kind==='bayer'?.6:kind==='shared'?.87:.94,kind==='bayer'?.5:.9,q.copa)
     if(row){
       for(const t of row.posts||[])add('post',t,.18,.16)
       for(const t of row.isletas||[])add('tree',t,-.98,.9)
       for(const t of row.hitos||[])add('post',t,-.95,.16)
       for(const t of row.trees)add('tree',t,.83,1.04)
       for(const t of row.lamps)add('lamp',t,.66,.37)
       for(const t of row.benches||[])add('bench',t,.85,1.03)
       if(r.id===23957692&&k>0){
         for(let t=4.4;t<l-4;t+=3.21){
           if(a[0]===-914.6&&t>26&&t<38)continue
           add('post',t,.164,.136)
         }
       }
       continue
     }
     if(kind==='bodolz'){
       for(let t=k>0?6.7:10;t<l-4.1;t+=12.6){
         add('tree',t,.83,1.04)
         if(t<l-9&&Math.floor(t/12.6)%3===1)add('lamp',t+5.33,.66,.37)
       }
       continue
     }
     if(r.id===23995531){
       // The railings change at the small crossing by the old salon.
       // Leave gaps by driveways, the bar tables and the guest house.
       if(l>36&&l<45){
         for(let t=4.2;t<l-3;t+=3.21)add('post',t,.24,.17)
         for(const t of k<0?[8.48,19.05,29.3,37]:[11.41,23.72,33.15])add('tree',t,1,1.08)
         add('lamp',k>0?16.1:32.4,.51,.34)
         if(k<0)add('bench',13.49,1.04,1.04)
       }else if(l>60){
         for(const t of [4,7.3,10.6,14,17.4,20.8,24.3,27.7,31.1,34.5,37.9]){
           if(k<0&&t>21&&t<27)continue
           add('stone',t,.24,.21)
         }
         for(const t of k<0?[9.7,20.62,31.2]:[4.95,19.97,32.36])add('tree',t,.86,1.05)
         for(const t of k<0?[6.22,34.4,62.2]:[15.05,40.02,66.1])add('lamp',t,.67,.34)
         if(k>0)add('bench',27.75,1.09,1.03)
       }
       continue
     }
     if(kind==='shared'){
       // L'Estatut al sur de la Sequiota solo los lleva junto al colegio, a poniente.
       if(r.id!==43941624&&r.id!==23957548&&!(r.id===105892229&&k>0&&a[1]>58.3)){
         for(let t=4.5;t<l-4;t+=3.54)add('post',t,.16,.17)
       }
       if(r.id!==43941624){
         for(let t=k>0?8:18;t<l-4;t+=25){
           add('lamp',t,.43,.28)
           // The first planting pit on La Pau sits between the two shops.
           const spacing=r.id===23957548&&a[0]===-898.7&&t===8?8.23:5.5
           if(r.id!==23957476)add('tree',t+spacing,.87,1.02)
         }
       }
       continue
     }
     // Mediterrània solo tiene farolas al este, una cada veintipocos metros.
     if(kind==='estacio'&&k>0)for(const z of farolasEstacio){const t=(z-a[1])*l/(b[1]-a[1]);if(t>0&&t<=l)add('lamp',t,.71,.34)}
     for(let t=k>0?7:13;t<l-2;t+=28){
       // En Santa Àgueda las farolas van contra el trasdós y dejan pasar.
       if(kind!=='estacio')add('lamp',t,kind==='bayer'?.36:r.id===46581987&&k>0?.98:.71,.34)
       if(kind!=='agueda'||k===1)add('tree',t+5.1,.94,kind==='bayer'?1.09:1.55)
       if(kind==='tomas')add('bench',t+8.8,.99,1.05)
     }
     if(kind==='bayer')for(let t=2.8;t<l-.9;t+=3.68)add('post',t,.22,.11)
   }
 }
 for(const {sueltos,p} of arbolado)if(sueltos)for(const [de,a,copa] of p){
   const [x,z]=correPieza('tree',[de,a])
   fixtures.push({type:'tree',p:[x,z],kind:'albeniz',k:1,yaw:0,gap:.9,copa})
   obstacles.push({p:rect(x,z,.24,.24)})
 }
 oliverMetgePlan(map,obstacles,parked)
 fontSenyorPlan(obstacles)
 return {fixtures,streets,naves:navesPlan(map,obstacles,parked),ocio:ocioPlan(map,obstacles,parked),sala:salaPlan(map,obstacles,parked),parque:parquePlan(map,obstacles,parked),miradores:miradorPlan(map,obstacles,parked),montornes:montornesPlan(map,obstacles,parked,height),kart:kartPlan(map,obstacles,parked),torres:torresPlan(map,obstacles,parked),gual:gualPlan(map,obstacles,parked),aquatic:aquaticPlan(map,obstacles,parked),clot:clotPlan(map,obstacles),estacio:estacioPlan(map,obstacles),salines:salinesPlan(map,obstacles)}
}
