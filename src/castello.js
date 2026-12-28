import {lineX,dist} from './geo.js'
import {footprint,offset} from './ratlla.js'

// Axes of Avinguda de Castelló and the paved part of Plaça de les Corts
// Valencianes (OSM 23920895). The slope and offsets are in game metres.
// Both the renderer and the walking planner consume the same footprints.
export const castelloRoads=new Set([469742617,471444336,469742616,664892717,705754432])
export const plaza=(u,v)=>[-1003+u-.108*v,352.4+v-.079*u,.079]
export const waterFeature=[[-1002,370],[-997.8,369.8],[-997,383.5],[-1003.4,384]]
export const playPads=[
 [[-996.3,367.7],[-985.6,366.7],[-984.1,383.9],[-994.8,384.9]],
 [[-993.3,387.4],[-986,386.8],[-985.5,393.2],[-992.8,393.8]]
]
// Paired kerbs stop at the projecting side street, including the two
// staggered junctions at Desert and Jutge Manuel Gual.
export const pavements=[
 [14,75.2,11.4,11.2],[81.3,149.5,11.4,8.9],[156,213.3,11.6,8.6],
 [219.1,227.2,10.2,8.2],[227.2,233.1,0,8.2],[233.1,281.6,10.3,9.3],
 [287.7,343.2,15.3,16.9],[349.2,401.3,16.3,12.7],[401.3,406.5,0,12.7]
]
export const laneHalf=z=>z>216.4&&z<284.5?4.95:3.3
// Aparcamiento en línea de la acera de poniente, [desde, hasta]: vista de la calle de
// noviembre de 2024. Los extremos son estimados: libran las esquinas y los pasos.
export const bahias=[[87.5,141.5],[168.4,208.6]]
// Lo que el aparcamiento mete el bordillo a cada lado de la calzada.
export const bahia=(z,k)=>z>=287&&!(z>=349&&k<0)?2.75:k>0&&bahias.some(([a,b])=>z>a&&z<b)?2.1:0
export function castelloPlan(map,obstacles=[],parked=[]){
 const axis=map.roads.filter(r=>castelloRoads.has(r.id)).flatMap(r=>r.p)
   .sort((a,b)=>a[1]-b[1]).filter((p,i,t)=>!i||t[i-1][1]!==p[1])
 if(axis.length<12||!map.roads.some(r=>r.id===23920895))return null
 const at=(z,d=0)=>[lineX(axis,z)-d,z,Math.atan2(lineX(axis,z-1)-lineX(axis,z+1),2)]
 const fixtures=[],parking=[]
 function solid(type,where,w,d){
   obstacles.push({p:footprint(where,w,d),castello:type,parked:type==='car'})
 }
 function fixture(type,where,w,d=w,extra={}){
   const [x,z,a]=where
   fixtures.push({type,p:[x,z],a,w,d,...extra})
   if(w)solid(type,where,w,d)
 }
 function turn([x,z,a],r){return [x,z,a+r]}
 const way=(z,k,d)=>at(z,k*(laneHalf(z)+d+(z<285?bahia(z,k):0)))
 for(const [k,rows] of [[1,[27,49,71,91,117,138,169,194,221,249,277,309,332,357,382]],
                         [-1,[21,41,60,82,102,124,148,171,192,209,231,256,274,296,319,340,364,392]]]){
   for(const z of rows){
     const t=way(z,k,1.04)
     fixture('lamp',t,.18,.18,{k,fernandina:true})
   }
 }
 for(const [k,rows] of [[1,[37.59,55,67,97,102,121,128,159,172,183,200,258.45,271.57,299,308.9,326,350.9,364,373,391]],
                         [-1,[27,36,49,63,90,116,125,133,138.3,167,175,182,199,223,248,259.2,291,304,310.5,328,336,355,384,394]]]){
   for(const z of rows){
     // Leave the direct pavement between Abella and Antonio Mata open.
     const d=z===308.9?3.56:z>285?4.35:z>216?1.02:1.37
     fixture('tree',way(z,k,d),.41,.41,{size:z>285?5.4:4.7})
   }
 }
 for(const [z,k] of [[40,1],[57,-1],[94,1],[136,1],[165,1],[178,-1],[198,1],[268,-1],[315,-1],[338,1],[365,1],[386,-1]]){
   fixture('bench',turn(way(z,k,z>285?3.54:.85),k*Math.PI/2),1.82,.54)
 }
 // Wall of the lot between the number 30 and Bazar Nuevo Siglo.
 fixture('lot',[-1009.38,122.5,1.625],14.22,.171)
 // The garden is set back from the kerb. Leave the double gate open
 // straight through to the entrance and turn the two leaves inwards.
 const entry=[-993.58,174.07,-1.647]
 for(const k of [-1,1]){
   const span=k===1?7.51:13.97
   fixture('grille',offset(entry,k*(1.34+span*.5),0),span,.432,{k})
   fixture('gate',offset(entry,k*1.489,-.86),.134,1.39)
   fixture('bed',offset(entry,k*4.841,-4.43),5.41,6.9,{k})
 }
 // The stone tree ring and the small seated figure on the north side.
 fixture('ring',at(293.2,8.76),2.56)
 fixture('figure',at(293.1,11.14),.87,.91)
 for(const [z,k] of [[293,1],[299,-1],[307,-1],[366.6,1],[313,-1],[354,1],[373,1],[380,1],[389,1]]){
   const [x,t,r]=at(z,k*4.74),p=[x,t],a=(k>0?Math.PI:0)-r
   if(map.crossings?.some(q=>dist(q,p)<=4.35))continue
   const v={p,a,v:0,parked:true,seed:((z*23+19)%97)/97}
   parking.push(v);parked.push(v)
   solid('car',[x,t,r],1.86,4.52)
 }
 // La fila de poniente, con algún hueco.
 for(const z of [90.4,95.9,101.5,107.2,118.6,130,135.6,171.2,176.8,182.5,194,199.7,205.4]){
   const [x,t,r]=at(z,laneHalf(z)+1.14),v={p:[x,t],a:Math.PI+r,v:0,parked:true,seed:((z*17+5)%97)/97}
   parking.push(v);parked.push(v)
   solid('car',[x,t,-r],1.8,4.3)
 }
 // Two palms inside the patio at the start of the avenue: the wall stops people.
 for(const k of [-1,1])fixture('palm',offset([-984.5,31.9,-1.636],k*8.15,-1.6),0,0,{size:k===1?5.91:7.52})
 // Seven yellow posts round the corner of Sequiota and, after them, the white
 // troughs along the kerb. Public street view, November 2024; the troughs
 // leave the way to the door open.
 for(let z=16.6;z<23;z+=1)fixture('post',way(z,-1,.36),.12)
 for(const z of [23.9,25.1,26.3,27.5,31.7,32.9,34.1])fixture('trough',way(z,-1,.44),.46,1.06)
 // Slatted canopy at the clipped corner of the sushi restaurant.
 const canopy=[-1025.25,335.88,.086]
 fixture('canopy',canopy,0,0,{span:4.75,length:6.14})
 for(const k of [-1,1])for(const side of [-1,1])fixture('planter',offset(canopy,k*2.22,side*2.91),.73,.79)
 // Kiosks and fittings beyond the kerb use the same local datum as the
 // paving so a tilted road or a downhill garden cannot raise the doors.
 fixture('shelter',[-1007.8,369.9,-1.47],3.54,1.31)
 fixture('fountain',[-1000.07,376.87,.063],0)
 obstacles.push({p:waterFeature,castello:'fountain'})
 fixture('ship',[-990.27,375.78,.082],4.02,13.7)
 fixture('slide',[-993.68,372.05,.082],2.08,1.23)
 fixture('swing',[-989.33,390.34,.08],4.41,1.76)
 fixture('spring',[-979.72,387.83,.08],2.31,.75)
 const pergolas=[plaza(49,12),plaza(78,12)]
 for(const where of pergolas){
   fixture('pergola',where,0,0,{span:27,length:8.6})
   for(const k of [-1,1])for(const x of [-13,-6.5,0,6.5,13]){
     const anchor=offset(where,x,k*3.94)
     solid('post',anchor,.18,.18)
     if(x!==0)fixture('bench',offset(where,x+Math.sign(x)*-.35,k*2.7),2.6,.68,{flat:true})
   }
 }
 for(const u of [34,42,49.5,57,64,71,78,85,92]){
   fixture('tree',plaza(u,4.55),.47,.47,{size:6.25})
   if(u%2)fixture('tree',plaza(u,18.3),.47,.47,{size:5.74})
 }
 for(const u of [9,20,36,55,72,93])fixture('lamp',plaza(u,1.52),.18,.18,{k:-1})
 for(const u of [10,33,49,65,84,96])fixture('lamp',plaza(u,47.51),.18,.18,{k:1})
 for(const u of [13,29,44,59,74])fixture('bench',plaza(u,6),2,.59)
 for(const [u,w] of [[34,16],[57,22],[80,18]]){
   fixture('garden',plaza(u,42.15),w,5.08)
   for(const k of [-1,0,1])fixture('tree',plaza(u+k*w*.35,42.15),.53,.53,{size:k===0?7:4.7,grass:true})
 }
 fixture('utility',plaza(93.5,32.9),13.3,4.35)
 fixture('garden',plaza(97.02,18.6),5.58,23.7,{rust:true})
 for(const v of [10,16,22,28])fixture('tree',plaza(97,v),.52,.52,{size:5.7,grass:true})
 fixture('pavilion',[-982.02,371.07,.124],0,0,{span:6.7,length:4.78})
 for(const i of [-1,1])solid('post',offset([-982.02,371.07,.124],i*3.2,2.24),.108,.108)
 fixture('veranda',[-968.71,413.38,.092],4.55,5.76)
 fixture('bench',[-968.46,410.02,.092+Math.PI],1.81,.53)
 // The garage forecourt of Carrer dels Frares is open onto the street.
 for(const x of [-1049.5,-1032.2]){
   fixture('camper',[x,869+(x+1040.6)*.206,-.205],2.27,5.36,{stripe:x<-1040?'#377687':'#c07742'})
 }
 const reserved=(x,z)=>z>=338&&z<412&&x> -1015&&x< -897||
   z>406&&z<418&&x> -972&&x< -955||
   z>13&&z<409&&Math.abs(lineX(axis,z)-x)<(z>284?16.8:10.1)||
   z>855&&z<876&&x>-1056&&x< -1025&&z>861+(x+1056)*.205
 return {at,axis,fixtures,parking,reserved}
}
