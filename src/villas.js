import {plazas,farola,murete,cotaAcceso,nivel,paneles,esquinas} from './viario/c8/paseo.js'
import {dist,lineX,segment,random} from './geo.js'
import {plazaEnd,walkLine} from './torreon.js'
import {footprint} from './ratlla.js'
import {seafront,surveyedPromenade} from './parcelasA/tapiasArtola.js'
import {paseoMedido} from './parcelasB5/norte/tapiasPaseo.js'
import {paseoCasco} from './parcelasC/casco/paseo.js'
import {paseoVillas} from './parcelasC/villas/tapiasFrente.js'
import {paseoVoramar} from './parcelasC/voramar/tramo.js'

export const hotelEnd=-1668.6
const links=[24030674,24034297,24034433,24034434,28422886,222650545,414546041,414546042,842370171,842370185]
export const isVillasLink=id=>links.includes(id)
const gates=[-135.2,-235.4,-364,-398.1,-552.2,-708.6,-771.6,-816.3,-827.9,-883.7,-988.9,
  -1049.6,-1173.3,-1392.7,-1495.5,-1566.8,-1601.3,-1632.8,-1637]
const anteriores=[-135.2,-235.4,-398.1,-552.2,-648,-771.6,-883.7,-988.9,-1049.6,
 -1173.3,-1267,-1392.7,-1495.5,-1566.8,-1651.3]
export const walks=anteriores.map(cotaAcceso)
const stair=[-99.3,-312,-364,-469,-714,-827.9,-933,-1115,-1312,-1601.3]
const plantilla=[...anteriores,...stair]
const openings=[...walks,...stair]
const davalos=z=>z> -680.5&&z< -648.4
const news=z=>z> -899.4&&z< -865.5
const terrace=z=>Math.abs(z+528)<13
const court=z=>z< -701&&z> -840
const portico=z=>Math.abs(z+364)<10.3||Math.abs(z+827.9)<10.3||Math.abs(z+1601.3)<16.2
// Pasos enlosados entre los arriates de Villa Isabel, medidos en la vista aérea.
// Junto al aseo de Coloma 31 la losa sigue hasta la caseta.
const enlosado=z=>z< -994.1&&z> -1000.6||z< -1105.9&&z> -1120.9||z< -1130.5&&z> -1144.7
const arriate=z=>z< -156&&z> -1647&&!court(z)&&!terrace(z)&&!portico(z)&&!davalos(z)&&!news(z)&&
  gates.every(t=>Math.abs(t-z)>5.23)
// Palmeras de abanico plantadas en la arena, en dos grupos junto a las duchas. [z, distancia al eje, altura]
const arena=[[-1363.4,6.3,4.6],[-1364.2,8.8,4],[-1361.7,8.4,7.3],[-1371.9,6.7,3.2],[-1370.8,7.9,4.6],
 [-1605.6,9.6,8],[-1598.4,11.6,4.4],[-1595.9,9.1,3],[-1593.6,10.6,4]]
export const lawn=z=>arriate(z)&&!enlosado(z)
export const exit=(z,margin=0)=>openings.some(t=>Math.abs(t-z)<2.33+margin)
export const shoreWall=z=>murete(z)??4.64+Math.max(0,1.98*(Math.cos(Math.PI*Math.min(1,Math.abs(z+1173.3)/26))+1),
  2.92*(Math.cos(Math.PI*Math.min(1,Math.abs(z+766)/67))+1))
const access=r=>{
 // The simplified footway cuts close to a corner of the footprint at
 // Villa Elisa. Bend round it, leaving the two mapped ends untouched.
 if(r.id===28422886)return [r.p[0],r.p[1],[-65.2,-1642.28],[-52,-1640.22],r.p.at(-1)]
 // Keep the entire walking strip clear of the service building on the
 // southern side of the Bernat Artola link.
 if(r.id===414546041)return [r.p[0],[-110,-550.98],[-96,-551.51],r.p.at(-1)]
 return r.p
}

export function villasPlan(map,obstacles=[]){
 if(!map.roads.some(r=>r.id===24211330))return
 const axis=walkLine(map),road=z=>lineX(axis,z)
 const at=(z,d=0)=>[road(z)+d,z]
 const pose=(z,d=0)=>[...at(z,d),Math.atan2(road(z+2)-road(z-2),4)]
 const path=axis.filter(([,z])=>z<plazaEnd)
 path.push(at(plazaEnd))
 const paths=[{id:'paseo',p:path,w:4.7}]
 const edge=z=>lineX(map.shore,z)
 for(const r of map.roads)if(isVillasLink(r.id))paths.push({id:r.id,p:access(r),w:Math.min(r.w,2.77)})
 // Additional seasonal planks connect the openings to dry sand. Their
 // length follows the beach, never the transient poles or sunshades.
 for(const z of walks){
   const x=road(z),end=edge(z)-17.65
   paths.push({id:'arena'+z,w:2.08,wood:true,p:[[x,z],[x+shoreWall(z)+2.5,z],[end,z]]})
 }
 for(const z of stair)paths.push({id:'mar'+z,w:2.88,p:[at(z),at(z,shoreWall(z)+3.6)]})
 const segments=[]
 for(const {id,p,w} of paths)for(let i=1;i<p.length;i++){
   const a=p[i-1],b=p[i]
   segments.push({id,a,b,w:w/2,lo:Math.min(a[1],b[1])-w/2,hi:Math.max(a[1],b[1])+w/2})
 }
 function nearPath(x,z,r=.5){
   if(z< -1720||z> -66||x< -168||x>138)return false
   return segments.some(l=>z>l.lo-r&&z<l.hi+r&&segment(x,z,l.a,l.b).d<r+l.w)
 }
 // Player, walkers and their contact shadows share the surface offsets.
 const beachPaths=paths.filter(v=>typeof v.id==='string'&&v.id!=='paseo')
 function pavement(x,z){
   if(z<hotelEnd||z>=plazaEnd||x< -91||x>138)return 0
   const d=x-road(z)
   if(d< -5.27)return 0
   const y=nivel(d,z)
   if(y!==undefined)return y
   if(d<=shoreWall(z))return d>=-4.88&&d<=-3.37&&lawn(z)?.038:.032
   const path=beachPaths.find(({p,w})=>Math.abs(p[0][1]-z)<w/2&&x<=p.at(-1)[0])
   return !path?0:path.wood?.018:.024
 }
 const walls=[],props=[],cuts=[hotelEnd,plazaEnd]
 const measured = surveyedPromenade(map),norte=paseoMedido(map),casco=paseoCasco(map),villas=paseoVillas(map),voramar=paseoVoramar(map)
 for (const z of plantilla) cuts.push(z - 2.33, z + 2.33)
 for(const [,z] of path)cuts.push(z)
 for(let z=hotelEnd+3.45;z<plazaEnd;z+=3.45)cuts.push(z)
 const points=[...new Set(cuts)].sort((a,b)=>a-b)
 const rng=random(247)
 function wall(kind,u,v,w){
   const l=dist(u,v)
   if(l<.05)return
   const p=[(u[0]+v[0])/2,(u[1]+v[1])/2,Math.atan2(v[0]-u[0],v[1]-u[1])]
   walls.push({p,l,kind,w})
   obstacles.push({p:footprint(p,w,l)})
 }
 const extra=[]
 const mar=(a,b)=>wall('sea',at(a,shoreWall(a)),at(b,shoreWall(b)),.42)
 for(let i=1;i<points.length;i++){
   const a=points[i-1],b=points[i],z=(a+b)/2
   if(!exit(cotaAcceso(z))&&z> -1665.4&&z< -84&&!terrace(z)&&!news(z)&&!(z> -675&&z< -655)){
     const zs=paneles(a,b)
     mar(zs[0],zs[1])
     for(let j=2;j<zs.length;j++)extra.push([zs[j-1],zs[j]])
   }
   if(z< -110&&z> -1656&&!measured(z)&&!norte(z)&&!casco(z)&&!villas(z)&&!voramar(z)&&!portico(z)&&!court(z)&&!terrace(z)&&!davalos(z)&&gates.every(t=>Math.abs(t-z)>5.5)){
     // Rematar el último paño inferido en la esquina medida de Tamarindos.
     // El eje genérico dejaba aquí una abertura transitable de 1,40 m.
     const end=measured(b)?seafront[0].b:at(b,-5.27)
     wall(Math.floor(z/16)%3?'garden':'rail',at(a,-5.27),end,.23)
   }
 }
 for(const [a,b] of extra)mar(a,b)
 function place(kind,z,d,w,l=w,size=1,angle){
   const p=pose(z,d)
   if(angle!==undefined)p[2]=angle
   props.push({kind,p,w,l,size})
   obstacles.push({p:footprint(p,w,l)})
 }
 // Retain the longitudinal positions from the OSM furniture data. A few
 // points on the path centre are moved sideways onto the planting strip.
 const mapped=map.features.filter(([k,[x,z]])=>z< -78&&z> -1660&&
   ['bench','drinking_water','tree'].includes(k)&&x>road(z)-11&&x<road(z)+3)
 for(const [kind,[x,z]] of mapped){
   if(kind==='bench')place('seat',z,-3.17,.73,1.98)
   if(kind==='drinking_water')place('tap',z,3.37,.37,.31)
   if(kind==='tree')place('palm',z,Math.min(x-road(z),-4.12),.51,.51,7.1+rng()*1.7)
 }
 // Farolas sobre las dos franjas crema, enfrentadas; al norte de Z −1480, al
 // tresbolillo. Una de cada dos lleva papelera negra (panorámicas de agosto de 2024).
 const papelera=[]
 function lamp(z,k){
   place('lamp',z,2.68*k,.224)
   if(Math.round(z/19.3)%2)papelera.push([z,k])
 }
 for(let z=-1645;z< -80;z+=19.3){
   if(plantilla.some(t=>Math.abs(t-z)<3.33)||terrace(z)||portico(z)||news(z)||davalos(z))continue
   lamp(farola(z),1)
 }
 for(let z=-1650;z< -126;z+=11.47){
   if(!arriate(z)||mapped.some(([,p])=>Math.abs(z-p[1])<3.41))continue
   const h=5.14+rng()*3.32
   place('palm',z,-3.94,.52,.52,h)
   if(rng()<.63&&arriate(z+3.42)&&mapped.every(([,p])=>Math.abs(z+3.42-p[1])>2.66))
     place('seat',z+3.42,-3.13,.72,2.06)
 }
 // Flanquean la explanada de los puestos y la terraza de Dávalos.
 for(const z of [-896.5,-870.2,-673,-657])lamp(z,1)
 for(const z of [-1589.7,-1610.5])lamp(z,1)
 for(const z of [-1583.5,-1602.6,-1622])lamp(z,-1)
 // Las del lado de las villas esquivan los accesos y los bancos.
 for(let z=-1645;z< -80;z+=19.3){
   const base=z< -1480?z+9.65:z
   if(base< -1575)continue
   const t=[0,1.7,-1.7,3.2,-3.2].map(d=>base+d).find(t=>arriate(t)&&
     links.every(id=>!segments.some(l=>l.id===id&&segment(...at(t,-2.68),l.a,l.b).d<l.w+.9))&&
     props.every(v=>v.kind!=='seat'||dist(v.p,at(t,-2.68))>1.4))
   if(t!==undefined)lamp(t,-1)
 }
 for(const [z,k] of papelera)place('bin',z-.4,2.68*k,.4)
 for(const z of [-891.8,-877.1,-868.4,-678.4,-653.4])place('palm',z,-4.18,.52,.52,6.91+rng()*1.41)
 // Seasonal installations and features observed on the two promenades.
 for(const [z,d] of [[-151,-3.54],[-1418,11.27]])place('hut',z,d,2.66,3.64)
 // Aseos públicos de rayas: Artola 12, Coloma 31 y el adaptado, en la arena sobre su tarima.
 for(const [z,d] of [[-554.9,-3.27],[-998.4,-3.9],[-834,6.05]])place('aseo',z,d,1.9,2.2)
 // Atriles de los paneles y duchas de madera junto al murete.
 for(const [z,d] of [[-1358.5,-3.7],[-1588.4,-3.1]])place('atril',z,d,.62,.86)
 for(const [z,d] of [[-1362.4,7.1],[-1597.3,7.7]])place('ducha',z,d,.24)
 for(const [z,d,h] of arena)place('abanico',z,d,.44,.44,h)
 for(const z of [-1156.4,-1190.2])place('candelabra',z,shoreWall(z)-.73,.32)
 for(const z of [-186,-207])for(const d of [23,32])place('post',z,d,.128,.128,1,0)
 for(const z of [-1442,-1448,-1454])place('sail',z,17.4,2.14,5.1,1,-1.34)
 for(const [z,d] of [[-1664,-4.55],[-1664,-3.08],[-1664,3.46]])place('pot',z,d,.99)
 // Cuatro banderas de la playa junto a los puestos, con su aparcabicis (agosto de 2024).
 for(let i=0;i<4;i++)place('bandera',-905.6+i*2.3,shoreWall(-905.6+i*2.3)+.62,.16,.16,i)
 place('rack',-902.4,shoreWall(-902.4)-.86,.81,2.92)
 place('panel',-1659.4,3.64,.18,2.87)
 place('rack',-1661.4,2.95,.81,2.92)
 plazas(place,wall,at)
 return {at,road,axis,paths,points:esquinas(points),walls,props,nearPath,pavement}
}
