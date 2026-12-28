import {clamp,dist,move,yaw} from '../geo.js'

// Lote A. Work in metres along the original way. Left/right always refer to
// its stored direction (Torre points INLAND). Distances from the centreline
// to the parcel side of each walk include any cycle and parking strips.
// Estimates from PNOA 2024, frontage and street views. See docs/fidelidad/viario.
const profiles=new Map([
 // Sant Tomàs and the approaches to the old town
 [97410879,[6.6,8.52,7.15,'tomas']],
 [23911143,[6.6,8.62,6.64,'tomas']],
 [766315721,[3.64,4.35,3.54,'lane']],
 [23958106,[3.32,4.92,3.54,'font']],
 [24450541,[3.09,0,0,'lane']],
 [23976870,[3.12,3.57,3.54,'dolors']],
 [23970225,[3.18,3.5,3.46,'shared']],
 [23977033,[3.18,3.49,3.46,'shared']],
 [23957512,[3.18,3.49,3.46,'shared']],
 // Plaça de l'Estació and Moll del Raïm
 [62295049,[3.96,0,0,'station']],
 [62295055,[3.98,0,0,'station']],
 [23920891,[3.58,5.62,7.64,'station']],
 [586081313,[3.58,7.82,7.66,'station']],
 [105892228,[6.32,9.95,6.38,'station']],
 [24806992,[3.42,4.36,8.1,'peris']],
 [223025593,[3.42,4.36,2.4,'peris']],
 [246433481,[3.18,2.16,8.38,'aisle']],
 [24011190,[3.52,4.85,5.52,'station']],
 [69908686,[3.41,3.71,4.04,'moll']],
 [23957917,[6.58,9.16,6.45,'elies']],
 // From the sports centre to Gran Avinguda
 [297971729,[3.04,7.04,2.72,'high']],
 [24002847,[3,2.82,4.68,'tirant']],
 [24003242,[3.06,3.83,2.67,'head']],
 [24003243,[3.2,3.58,4.08,'oceania']],
 [24003378,[4.62,3.88,3.86,'tramuntana']],
 [467794281,[9.9,7.36,6.68,'gran']],
 [467794284,[9.9,7.42,6.57,'gran']],
 [467794289,[6.6,7.66,6.71,'gran']],
 [468909405,[9.9,7.24,6.76,'gran']],
 // From Consum to the pedestrian continuation to the sea
 [224867485,[3.04,6.82,2.91,'low']],
 [24034630,[3.33,0,0,'lane']],
 [24034631,[3.32,0,0,'lane']],
 [24883318,[3.22,0,0,'lane']],
 [24883319,[3.22,0,0,'lane']],
 [24034635,[3.23,0,0,'concrete']],
 [24034632,[3.24,0,0,'lane']],
 [1075174456,[5.08,0,0,'lot']],
 [1075174454,[5.08,0,0,'lot']],
 [1075174455,[5.08,0,0,'lot']],
 [169409381,[3.19,3.74,5.36,'corte']],
 [23921073,[7.84,0,0,'alameda']],
 [24019596,[3.06,0,0,'pouet']]
])

// Delivery only on El Pouet. No through traffic in the shared centre
// or on side accesses from Torre. Rafael Gil exits towards la Corte.
const access=new Set([23946323,23957512,23957548,23957721,23976870,23977069,23995531,105892229,62295048,24450541,
 1075174454,1075174455,1075174456,766315721,766512566,246433480,
 24034630,24034631,24883318,24883319,24034632,24034635,170565003,1484721810,24003242,246433481])
const replaced=new Set([24842381,169409384])
const bounds=[[-1080,-900,-360,0],[-900,0,-180,0],[-180,180,0,180]]
export function inA(x,z){
 const i=Math.floor(x/180),j=Math.floor(z/180)
 return j===-2&&i===-6||j===-1&&i>=-6&&i<0||j===0&&(i===-1||i===0)
}

// Later lots (see ./b1, ./b2) reuse this module with their own tables.
// A way that leaves A keeps the very same profile in the next lot.
export const profileA=id=>profiles.get(id)
const loteA={profiles,access,replaced,bounds,inside:inA}

// Clip segments, not vertices. The remainder is still drawn by the game.
// No way overridden here exits and re-enters A on the same segment.
// With `merge`, a segment that runs through adjoining rectangles of the
// same lot keeps its whole covered span, not only the first one.
function clip(a,b,bounds,merge){
 let found
 for(const [x0,x1,z0,z1] of bounds){
   let lo=0,hi=1
   for(const [v,d,l,h] of [[a[0],b[0]-a[0],x0,x1],[a[1],b[1]-a[1],z0,z1]]){
     if(!d){if(v<l||v>=h)hi=-1;continue}
     lo=Math.max(lo,((d<0?h:l)-v)/d)
     hi=Math.min(hi,((d<0?l:h)-v)/d)
   }
   if(hi-lo<=1e-6)continue
   if(!merge)return [lo,hi]
   found=found?[Math.min(found[0],lo),Math.max(found[1],hi)]:[lo,hi]
 }
 return found
}

// A line may pass directly from one rectangle into the next. Split only
// at real outer boundaries to avoid a step in the middle of a sector.
// `prestado`: tramo medido que cruza la reserva de otro lote sin calle propia allí.
function portion(a,b,{bounds,inside,merge,prestado}){
 if(inside(...a)&&inside(...b))return [0,1]
 const span=clip(a,b,prestado?[...bounds,...prestado]:bounds,merge)
 if(span&&inside(...a))span[0]=0
 if(span&&inside(...b))span[1]=1
 return span
}

export function alignment(p){
 const stations=[0],normals=[]
 for(let i=1;i<p.length;i++){
   const a=yaw(p[i-1],p[i])
   normals.push([Math.cos(a),Math.sin(a)])
   stations.push(stations[i-1]+dist(p[i-1],p[i]))
 }
 const joints=p.map((_,i)=>{
   const [x,z]=normals[i-1]||normals[0],[u,v]=normals[i]||normals.at(-1)
   const f=Math.max(.82,1+x*u+z*v)
   return [(x+u)/f,(z+v)/f]
 })
 const length=stations.at(-1)
 const axis=Math.abs(p[0][0]-p.at(-1)[0])>Math.abs(p[0][1]-p.at(-1)[1])?0:1
 function at(s,d=0){
   let i=1
   while(i<stations.length-1&&stations[i]<s)i++
   const t=(s-stations[i-1])/(stations[i]-stations[i-1])
   const [x,z]=p[i-1],[u,v]=p[i],[cx,cz]=joints[i-1],[cu,cv]=joints[i]
   return [x+(u-x)*t+d*(cx+(cu-cx)*t),z+(v-z)*t+d*(cz+(cv-cz)*t)]
 }
 // Convert a documented local X or Z to metres along the clipped line.
 function chain(n){
   let i=1
   const sign=Math.sign(p.at(-1)[axis]-p[0][axis])
   while(i<p.length-1&&(p[i][axis]-n)*sign<0)i++
   const t=clamp((n-p[i-1][axis])/(p[i][axis]-p[i-1][axis]),0,1)
   return stations[i-1]+t*(stations[i]-stations[i-1])
 }
 function project(x,z){
   // La misma cuenta que segment, pero solo entera para el tramo más próximo.
   let d=Infinity,n=0,t=0,px=0,pz=0
   for(let i=1;i<p.length;i++){
     const a=p[i-1],b=p[i],dx=b[0]-a[0],dz=b[1]-a[1]
     const f=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1),0,1)
     const u=a[0]+dx*f,v=a[1]+dz*f
     if(Math.abs(x-u)>=d||Math.abs(z-v)>=d)continue
     const l=Math.hypot(x-u,z-v)
     if(l>=d)continue
     d=l;n=i;t=f;px=u;pz=v
   }
   if(!n)return {d}
   const a=p[n-1],b=p[n]
   return {x:px,z:pz,t,d,yaw:Math.atan2(b[0]-a[0],-(b[1]-a[1])),
     s:stations[n-1]+t*(stations[n]-stations[n-1]),
     offset:(x-px)*normals[n-1][0]+(z-pz)*normals[n-1][1]}
 }
 const angle=s=>yaw(at(s-.32),at(s+.32))
 return {p,length,axis,at,angle,chain,stations,project}
}

// The arrows on the ortho and the two signs at the mouths contradict
// the stored direction. Share the gate nodes with la Corte. Keep a single
// basis for the aisles, the end turn, perpendicular bays and the walkway.
export const lotAngle=1.632
export const lotPoint=(u,v)=>move([-187.55,-148.18],lotAngle,u,v)
const entry=[-169.24,-138.03],exit=[-166.86,-155.97]
const south=lotPoint(13.46,9.08),north=lotPoint(13.46,-9.08)
const carPark=new Map([
 [1075174456,[entry,south]],
 [1075174454,[south,lotPoint(-13.78,9.08),lotPoint(-16.38,7.99),lotPoint(-17.48,5.38),
    lotPoint(-17.48,-5.38),lotPoint(-16.38,-7.99),lotPoint(-13.78,-9.08),north]],
 [1075174455,[north,exit]],
 // El portón medido de Las Vegas (parcelasA/cocheras.js) cierra el fondo
 // de José Santa Cruz medio metro antes del nodo almacenado. La vía
 // acaba donde un coche todavía cabe delante. Los demás nodos no cambian.
 [24034630,[[-360.136,-140.415],[-362.125,-124.5],[-364.35,-106.7],[-366.575,-88.9],[-368.8,-71.1]]],
 // Aparcamiento de Consum. El eje almacenado roza la isleta de la boca de
 // levante y las plazas del fondo. Pasa por el centro de las dos bocas
 // medidas (parcelasA/pista.js) y entre las filas de plazas.
 [170565003,[[-370.9,-71.2],[-371.3,-68.8],[-372.1,-65.4],[-372.1,-55],[-370.75,-51],[-370.75,-41.07],
    [-370.75,-27.2],[-383.6,-27.2],[-383.6,-41.3],[-383.6,-55.4],[-383.6,-69.5],[-383.9,-71.9]]]
])

export function sections(map,lot=loteA){
 const {profiles,access,replaced,inside}=lot
 const runs=new Map(),edges=new Map(),overrides=new Map(),paths=new Map(),footpaths=new Map()
 for(const r of map.roads){
   const {id}=r,spec=profiles.get(id)
   if(!spec&&!access.has(id)&&!replaced.has(id))continue
   const p=[],spans=[],path=[r.p[0]]
   for(let i=1;i<r.p.length;i++){
     const a=r.p[i-1],b=r.p[i],part=lot.whole?.has(id)?[0,1]:portion(a,b,lot)
     if(!part){path.push(b);continue}
     const [lo,hi]=part
     const point=u=>u===0?a:u===1?b:a.map((x,j)=>x+(b[j]-x)*u)
     const start=point(lo),end=point(hi)
     // Split the traffic graph at the very same boundary as the mesh.
     // Otherwise the last half-link can use the next sector's width.
     // At Tramuntana the real junction is just 1.6 m south of A.
     // A second steering target there leaves turning cars diagonal in
     // front of the opposing lane. Keep one tangent to the existing node.
     // Preserve the original spacing of the navigation nodes on both
     // sides. Repartitioning a whole long segment at a sector boundary
     // would also move the fast-travel pins on neighbouring streets.
     // En las secciones idénticas a ambos lados con llegada comercial
     // se mantiene el punto de muestreo original de la red. La malla
     // sigue cortada en el límite exacto.
     if((lo>0||hi<1)&&id!==24003378&&!lot.continuous?.has(id)){
       const length=dist(a,b),steps=Math.ceil(length/18),t=lo||hi
       const cuts=[t]
       for(let j=1;j<steps;j++)if(Math.abs(j/steps-t)*length>.05)cuts.push(j/steps)
       for(const u of cuts.sort((a,b)=>a-b))path.push(point(u))
     }
     path.push(b)
     if(!p.length)p.push(start)
     p.push(end)
     if(spec||replaced.has(id))spans[i]=lo>0?[a,start]:hi<1?[end,b]:null
   }
   if(!p.length)continue
   // The short parking aisle at Metge Segarra has only one shared lane.
   // The stored axis grazes the cadastral wall at the bend. Use the same
   // offset in both directions. The end remains inside the footway mouth.
   if(id===24450541){
     p[0]=path[0]=[-1031.9,-311.72]
     p[1]=path[1]=[-1034.94,-311.65]
   }
   // In the blind end of Joaquín Ibáñez the OSM centre includes the
   // row of parked cars. Centre the shared lane between the exposed
   // kerbs and that row, meeting the original junction at Oceania.
   if(id===24003242){
     p.splice(0,1,[-627.04,-141.21],[-618,-140.16],[-595,-138.86],[-589.58,-137.99],[-545.2,-135.73])
     path.splice(0,path.length,...p)
   }
   if(id===169409381)for(const line of [p,path]){
     for(let i=0;i<line.length;i++){
       if(line[i][1]===-136)line[i]=entry
       if(line[i][1]===-152.6)line[i]=exit
     }
   }
   // Ejes medidos completos. Mismos nodos en la superficie y el grafo.
   const aisle=lot.traces?.get(id)??carPark.get(id)
   if(aisle)p.splice(0,p.length,...aisle)
   if(!r.walk&&(aisle||path.length>r.p.length||id===24450541||id===169409381))paths.set(id,aisle??path)
   if(r.walk&&replaced.has(id))footpaths.set(id,p)
   if(spans.length)overrides.set(id,spans)
   let run
   if(spec){
     const [w,left,right,kind]=spec
     const measured=lot.refine?.(id,p)
     run={id,w,left,right,kind,...alignment(measured??p),cuts:[],openings:[],bays:[],marks:[]}
     if(measured)run.adjusted=true
     // Una calle que vuelve sobre sí misma repite la X y la Z. Con `metros`, las
     // tablas del lote van en metros desde el comienzo de cada vía.
     if(lot.metros){run.metros=true;run.chain=n=>clamp(n,0,run.length)}
     if(kind==='head')run.apron={centre:p[0],angle:run.angle(0),inner:6.14,outer:7.23,first:2,last:44}
     runs.set(id,run)
   }
   // A later lot may leave the traffic on its mapped width and general
   // lane rules. Its drawn section then changes no driving behaviour.
   // `guided` lista las vías de un lote cartográfico cuyo tráfico sí sigue
   // la sección dibujada, como en A: callejones más estrechos que el mapa.
   const drawn=!lot.mapped||lot.guided?.has(id)
   // `propias`: las lleva otra pieza del juego, que las reconoce por el objeto.
   if(!r.walk&&!lot.propias?.has(id))edges.set(id,{...r,w:drawn?run?.w??r.w:r.w,one:r.one||id===24034632,
      via:drawn?run:undefined,local:access.has(id)})
 }
 function road(r,a,b){
   return edges.has(r.id)&&(lot.whole?.has(r.id)||inside((a[0]+b[0])/2,(a[1]+b[1])/2))?edges.get(r.id):r
 }
 return {runs,road,overrides,paths,footpaths}
}
