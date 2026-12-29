import {clamp,collides,dist,yaw,segment,move} from '../geo.js'
import {lotPoint,inA} from './sections.js'
import {pintada} from './mediana.js'
import {resultado} from '../trazado/cinta.js'

// Each interval is given by the easier coordinate to check on the ortho:
// local X on transversal ways and local Z on longitudinal ones. Positive
// sides are right of the way, not necessarily east. Zero opens both.
const mouthsA=[
 [97410879,-1,-268.4,-261.3],[97410879,-1,-255,-251.9],[97410879,1,-328.45,-323.1],
 [23911143,-1,-251.9,-249.2],[23911143,1,-247.7,-233.5],[23911143,-1,-233.7,-223.8],
 [23911143,1,-138.14,-133.28],[23911143,-1,-115.38,-110.67],[23911143,1,-84.23,-79.27],
 [23911143,1,-27,-21.4],[23958106,0,-977.1,-970.3],[23958106,1,-1061.7,-1055.48],
 [23976870,0,-230,-221.8],[23976870,0,-122.4,-117.2],[23976870,0,-37.4,-32.3],
 [23957512,0,-985.5,-978.6],[23957512,0,-906.1,-900.8],[23957512,0,-854.3,-850],
 [23970225,0,-1058.6,-1053.1],[23970225,0,-987,-983],
 [23977033,0,-1054,-1047.6],[23977033,0,-978.6,-972],
 // Plaça de l'Estació, west, centre, east
 [23920891,-1,-162.6,-152],[586081313,1,-126,-120.45],[586081313,1,-75.1,-72],
 [24011190,1,-72,-69.1],[24011190,-1,-44.3,-38.5],[24011190,0,-15.86,-9.6],
 [105892228,0,-153.4,-151.4],[105892228,0,-83.3,-80],
 [24806992,0,-80.2,-61.36],[24806992,1,-20.56,-15.3],[24806992,1,-12.2,-2.35],
 [223025593,0,-80.2,-57.74],[246433481,0,-64.1,-56.14],
 [69908686,0,-106.5,-101.4],[69908686,-1,-172.3,-163.1],
 // El ramal de Metge Segarra: sus aceras no entran en las calles de las puntas.
 [766315721,0,-271.2,-269.2],[766315721,0,-280.6,-278.9],
 [23957917,0,-94.1,-86.74],
 // Torre Sant Vicent and side arms
 [297971729,0,-465.48,-455.3],[297971729,1,-546.34,-536.18],[297971729,-1,-551.36,-540.19],
 [297971729,-1,-684.13,-679.28],[297971729,1,-702.27,-691.8],[297971729,-1,-764.7,-752.03],
 [24002847,0,-93.58,-88.1],[24003242,0,-628,-621.67],[24003242,0,-538.39,-534],
 [24003243,1,-139.49,-133.52],[24003243,0,-84.63,-80.1],[24003378,0,-80.4,-73.72],
 [467794281,-1,-75.7,-66.55],[467794281,1,-75.7,-65.51],
 [467794284,0,-82.8,-75.7],
 [224867485,0,-455.3,-445.34],[224867485,-1,-386.56,-381.5],[224867485,-1,-373.6,-368.34],
 [224867485,1,-370.78,-366.9],[224867485,1,-330.52,-326.65],[224867485,1,-289.34,-285.42],
 [224867485,0,-184,-179.3],
 [169409381,1,-21.82,-16.2],[169409381,-1,-65.1,-55.53],[169409381,1,-64.5,-53.88],
 [169409381,1,-114.5,-110.7],[169409381,-1,-140.96,-134.88],[169409381,-1,-158.73,-153.18]
]

// The bay itself is continuous. Its end, the lines and any parked car
// all use the same interval. Keep the end nearest the crossing empty.
const parkingA=[
 [97410879,-1,-360,-335.8,2.06,'bus'],[97410879,-1,-328,-291.4,2.06],
 [23911143,-1,-223.66,-140.83,2.08],[23911143,-1,-125.37,-116.98,2.08],
 [23911143,-1,-108.9,-80.19,2.08],[23911143,-1,-71.95,0,2.08],
 [23958106,-1,-1044.4,-984.2,1.98],[23958106,-1,-1066.8,-1051.32,1.94],
 [586081313,-1,-110.66,-73.22,4.64,'angle'],[586081313,1,-107,-82,2.05],
 [105892228,-1,-144.44,-84.36,4.69,'angle'],
 // The forecourt at the entrance to the Moll stays open to the kerb.
 [105892228,1,-144.35,-111.36,2.02],
 [105892228,1,-98.83,-83.24,2.02],
 [24806992,-1,-58.63,-9.43,2.02],[24806992,1,-59,-21.17,4.65,'angle'],
 [223025593,-1,-58.7,-9.44,2.02],[246433481,1,-56.25,-9.61,4.67,'angle'],
 [24011190,1,-54.4,-22.1,1.97],
 // Junto al hostal, coches a los dos lados; siguen en el lote B4.
 [24011190,1,-8.8,-.9,1.97],[24011190,-1,-8.8,-.9,1.86,'parallel',-.45],
 [23957917,-1,-69.7,-2.2,4.58,'existing'],[23957917,1,-20.9,-12.95,4.58,'across'],[23957917,1,-11.25,-4.1,4.58,'across'],[23957917,1,-4.1,-1.5,4.58,'across'],
 [24002847,1,-180,-100,2,'unpainted'],[24003242,-1,-618.2,-544.5,1.84,'unpainted'],
 [467794289,1,-180,-138.08,2.01],[467794289,-1,-161.6,-138,2.08],
 [467794289,-1,-180,-162,2.17,'bus'],
 [169409381,1,-89.12,-66.34,2.1,'bus'],[169409381,1,-109.55,-89.4,2.04],
 [169409381,1,-180,-116.44,2.04]
]

// The two halves of Miquel Peris share stripes. Include the parking aisle.
// The extra OSM node on the Tramuntana bike crossing is not a second zebra.
const crossingsA=[
 [97410879,-332],[97410879,-287.4],[97410879,-257.8],[23958106,-979.3],[23958106,-1070.9],[23977033,-980.2],
 [23911143,-129.1],[23911143,-75.7],
 [766315721,-274.5],[62295049,-170.3],[62295055,-807.7],
 [586081313,-133],[24011190,-59],[24011190,-17.8],[105892228,-149],
 [24806992,-63.8,22.07,8.65],[24806992,-5.8,22.91,11.44],[23957917,-73.3],
 [297971729,-745.8],[297971729,-683],[297971729,-623.9],[297971729,-557.9],
 [297971729,-471.3],[467794281,-60],[224867485,-442.4],
 [224867485,-368.8],[224867485,-272.9],[224867485,-189.2],[169409381,-49.3]
]

// Lotes posteriores: 'b1-adoquin' es calzada de adoquín a un solo nivel y
// 'b1-ras' calzada de asfalto con las bandas laterales a su misma cota.
export const tiled=r=>r.kind==='shared'||r.kind==='dolors'||r.kind==='b1-adoquin'

// Ensanche de la calzada hacia un solo lado, sin mover el eje ni el carril
// de circulación: [vía, lado, desde, hasta, metros, trasdós de la acera].
// La Corte al norte de la boca de Torre: bordillo oeste a unos 3,1 m del
// eje y tapias a 4,5 m (PNOA 2024-07, ±0,5 m). Ver docs/fidelidad/cierre-b.
const widesA=[[169409381,-1,-180,-61,1.5,4.5]]
// Se pregunta cientos de miles de veces al arrancar: sin función por medio.
function wide(r,s,k){
 const l=r.wides
 if(l)for(let i=0;i<l.length;i++){const w=l[i];if(w.k===k&&s>=w.lo&&s<=w.hi)return w}
}
export const extra=(r,s,k)=>wide(r,s,k)?.extra??0

// Distance to the back of the footway. In Joaquín Ibáñez the parcel
// line steps in by the sports hall. The east walk at the Moll widens
// between its corners. Do not pave all the way to an inset fence.
// La tapia medida manda sobre el trasdós de la sección. Nunca deja menos acera
// que la que pide un peatón, salvo donde la propia sección ya era más estrecha.
export const aceraMinima=.86
export function outer(r,s,k){
 const d=trasdos(r,s,k),tapia=r.tapia?.(s,k)
 if(tapia===undefined||tapia>=d)return d
 return Math.min(d,Math.max(tapia,edge(r,s,k)+aceraMinima))
}
export function trasdos(r,s,k){
 const w=wide(r,s,k)
 if(w?.back)return w.back
 // A later lot may keep a constant walk behind a kerb that steps out.
 if(r.back)return r.back(s,k)
 if(r.kind==='head'){
   const wide=clamp((37-s)/5.5,0,1)
   return k<0?r.left+wide*(.61+.17*clamp((s-8)/18,0,1)):r.right+.735*wide
 }
 // Elíes, junto al pabellón: la acera llega al muro donde hay batería.
 if(r.kind==='elies'&&k>0)return r.right+2.71*clamp(24+r.at(s)[1],0,1)
 if(r.kind==='moll'&&k>0)return r.right+.72*clamp(Math.min((s-4)/13,(r.length-s)/15),0,1)
 return k<0?r.left:r.right
}

export function bike(r,s,k){
 if(k<0&&(r.kind==='high'||r.kind==='low'))return 2.19
 if(r.kind==='corte'&&k>0&&s<59.67)return 2.24
 // Lotes posteriores: carril bici a cota de calzada (lote.cycles).
 if(r.cycle&&k===r.cycle.k)return r.cycle.width
 return 0
}

export function edge(r,s,k){
 let d=r.w/2+extra(r,s,k)+bike(r,s,k)
 for(const b of r.bays)if(k===b.k&&s>b.lo-.78&&s<b.hi+.78)
   d=Math.max(d,r.w/2+(b.inset||0)+b.width*clamp(Math.min(s-b.lo+.78,b.hi+.78-s)/.78,0,1))
 // Narrow the three lanes into two before the parallel parking at Gran.
 if(r.id===467794289&&r.kind==='gran')d+=1.65*clamp((31-s)/19,0,1)
 return d
}

export const opening=(r,s,k)=>r.openings.some(o=>(!o.k||o.k===k)&&o.lo<=s&&o.hi>=s)
export function rise(r,s,k){
 if(tiled(r)||r.kind==='b1-ras')return .021
 if(pintada(r,s,k))return .02
 // En un ramal sin acera no aparece un escalón por terminar una boca.
 if(r.kind==='b1'&&!outer(r,s,k))return .022
 let factor=1
 for(const c of r.cuts)if(!c.k||k===c.k)
   factor=Math.min(factor,clamp((Math.abs(c.s-s)-c.width/2)/.88,0,1))
 for(const o of r.openings)if(!o.k||k===o.k)
   factor=Math.min(factor,clamp(Math.max(o.lo-s,s-o.hi)/.7,0,1))
 return .022+.089*factor
}

export function curbs({runs,closures},map,setbacks,lot){
 // A later lot brings its own tables and opens its own mouths.
 const mouths=lot?[]:mouthsA,parking=lot?.parking??parkingA,crossings=lot?.crossings??crossingsA
 const marks=[],gates=[],repainted=new Set()
 function interval(id,k,a,b){
   const r=runs.get(id)
   if(!r)return
   const x=r.chain(a),z=r.chain(b)
   if(Math.abs(x-z)<.001)return
   return {k,lo:Math.min(x,z),hi:Math.max(x,z)}
 }
 // Antes de abrir las bocas: las vías que llegan se detienen en el
 // bordillo ya ensanchado.
 for(const [id,k,a,b,extra,back] of lot?lot.wides||[]:widesA){
   const o=interval(id,k,a,b)
   if(o)(runs.get(id).wides??=[]).push({...o,extra,back})
 }
 lot?.mouths(runs,map,edge,outer)
 for(const args of mouths){
   const o=interval(...args)
   if(o)runs.get(args[0]).openings.push(o)
 }
 for(const [id,k,a,b,width,type='parallel',inset] of parking){
   const o=interval(id,k,a,b)
   if(o)runs.get(id).bays.push({...o,width,type,...(inset?{inset}:{})})
 }
 // `par`: vía gemela de sentido contrario que cruza la misma cebra.
 for(const [id,n,left,right,par] of crossings){
   const r=runs.get(id)
   if(!r)continue
   const s=r.chain(n),p=r.at(s),station=id===105892228&&runs.get(69908686)
   const end=station&&station.at(station.chain(-153.1))
   const a=end?yaw(p,end)-Math.PI/2:left&&!par?Math.PI:r.angle(s)
   const l=left??edge(r,s,-1),h=right??edge(r,s,1)
   // The long zebra is a single crossing in the orthophoto. The mapped
   // nodes at either end are intersections, not separate crossings.
   const enter=end?-5.48:-l,leave=end?dist(p,end)+2.07:h
   const signal=id===467794281?'avenue':n===-442.4||n===-471.3?'torre':null
   const mark={id,s,p,a,z:p[1],dual:!map.roads.find(t=>t.id===id).one||!!left,coast:true,
     from:-enter+.72,far:leave+(n===-287.4?.53:.72),enter,leave,signal,viario:true}
   // La espera queda delante de un cierre medido, nunca dentro.
   if(closures)for(const [key,k] of [['from',-1],['far',1]])
     while(mark[key]>1&&closures(...move(p,a,0,k*mark[key]),.42))mark[key]-=.02
   marks.push(mark);r.marks.push(mark);r.cuts.push({s,width:3.26})
   const gemela=par&&runs.get(par)
   if(gemela)gemela.cuts.push({s:gemela.project(...p).s,width:3.26})
   if(end)station.cuts.push({s:station.chain(-153.1),width:3.93})
   if(id===586081313){
     const adjoining=runs.get(23920891)
     if(adjoining)adjoining.cuts.push({s:adjoining.length,width:3.26})
   }
   if(left&&!par)for(const other of [223025593,246433481]){
     const arm=runs.get(other)
     if(arm)arm.cuts.push({s:arm.chain(n),width:3.26})
   }
 }
 for(const [x,z] of map.crossings||[]){
   if(marks.some(m=>Math.hypot(m.p[0]-x,m.z-z)<.66)||!lot&&(
     x===-545.7&&z===-77.6||
     x===-789.3&&z===-153.1||x===-810.5&&z===-64.1||
     (x===-807.3||x===-803.2)&&z===-5.8))repainted.add(x+','+z)
 }
 // Only lower the public kerb. Never extend the private threshold or
 // assume that a narrow pedestrian gate is a driveway.
 for(const plot of [...setbacks?.plots||[],...setbacks?.measured||[]]){
   const r=runs.get(plot.road)
   if(!r)continue
   const door=plot.point(plot.gate),{s,offset,d}=r.project(...door)
   if(d>10.5||d<r.w/2)continue
   // Between lots, the gate belongs to the stretch that passes in front
   // of it, not to the end of the neighbouring one.
   if(lot&&d>Math.abs(offset)+.03)continue
   // Una entrada medida al otro lado del límite es del lote vecino.
   if(!lot&&plot.measured&&!inA(...door))continue
   const k=Math.sign(offset),width=plot.width
   const drop=width>=2.4&&!opening(r,s,k)
   if(drop)r.cuts.push({s,k,width,gate:plot.index})
   gates.push({id:r.id,plot:plot.index,door,k,s,width,drop,p:r.at(s,k*edge(r,s,k))})
 }
 // The mouth beside El Pouet is visible beyond the bike track. The
 // source's service path starts just inside the kerb. Keep its walk-only
 // routing and stop the public ramp at the back edge of the footway.
 const path=map.roads.find(t=>t.id===1155259982),corte=runs.get(169409381)
 // Solo en A: en otro lote el tramo de la Corte no pasa por esa boca.
 if(!lot&&corte&&path){
   const {s}=corte.project(...path.p[0]),width=path.w
   corte.cuts.push({s,k:1,width})
   gates.push({id:corte.id,service:path.id,door:corte.at(s,corte.right),k:1,s,width,drop:true,p:corte.at(s,edge(corte,s,1))})
 }
 return {marks,gates,repainted}
}

// Use a small local index. This runs for every nearby person's feet.
export function footHeight(runs,corners=[]){
 const tiles=new Map(),median=runs.has(1075174454)&&[lotPoint(-13.8,0),lotPoint(16.24,0)]
 const fondos=resultado(()=>[...runs.values()].map(r=>{
   let d=0
   if(r.back)for(let s=0;s<=r.length;s+=.5)d=Math.max(d,outer(r,s,-1),outer(r,s,1))
   return d
 }))
 let n=0
 for(const r of runs.values()){
   // Un trasdós variable puede alcanzar la siguiente cuadrícula en
   // una plaza o detrás de una fila de aparcamiento en batería.
   const margin=Math.max(r.left,r.right,r.w/2,r.apron?.outer||0,fondos[n++])+1
   for(let i=1;i<r.p.length;i++){
     const [x,z]=r.p[i-1],[u,v]=r.p[i]
     for(let j=Math.floor((Math.min(x,u)-margin)/24);j<=Math.floor((Math.max(x,u)+margin)/24);j++)
       for(let k=Math.floor((Math.min(z,v)-margin)/24);k<=Math.floor((Math.max(z,v)+margin)/24);k++){
         const key=j*1000+k
         if(!tiles.has(key))tiles.set(key,new Set())
         tiles.get(key).add(r)
       }
   }
 }
 return (x,z)=>{
   const list=tiles.get(Math.floor(x/24)*1000+Math.floor(z/24))
   if(!list)return 0
   let y=0
   if(median&&x<-170&&x>-203&&z<-144&&z>-152){
     const m=segment(x,z,...median)
     if(m.t>0&&m.t<1&&m.d<=1.58)y=.083
   }
   for(const r of list){
     if(r.apron){
       const {centre,angle,inner,outer,first,last}=r.apron
       const d=Math.hypot(x-centre[0],z-centre[1])
       if(d>=inner&&d<=outer){
         const i=((yaw(centre,[x,z])-angle)*24/Math.PI+48)%48
         if(i>=first&&i<=last)y=Math.max(y,.111)
       }
     }
     const {s,d,offset}=r.walkProjection?.(x,z)??r.project(x,z),k=offset<0?-1:1
     // Un ramal sin acera no crea un bordillo de 15 mm en el límite
     // de su calzada. En el paseo manda la loseta de la ruta peatonal.
     if(!outer(r,s,k)&&!tiled(r))continue
     const joined=s===0&&r.joinsStart||s===r.length&&r.joinsEnd
     if(d>Math.max(outer(r,s,k),r.w/2)||d>Math.abs(offset)+(joined?1e-10:.03))continue
     if(r.kind==='alameda'){
       if(s>5.22&&s<r.length-3.85)y=Math.max(y,.047)
       continue
     }
     if(opening(r,s,k))continue
     if(d>=edge(r,s,k)-.015)y=Math.max(y,rise(r,s,k))
     else if(r.kind==='high'&&k<0&&d>r.w/2)y=Math.max(y,Math.min(.075,rise(r,s,k)))
     else if(tiled(r))y=Math.max(y,.018)
   }
   if(!y&&x>=-771&&x<=-175&&z>=-104&&z<=-52){
     for(const c of corners)if(Math.abs(c.inside[0]-x)<16&&collides(c.p,x,z,0))return .022
   }
   return y
 }
}
