import {footprint,offset} from './ratlla.js'
import {collides,dist} from './geo.js'

// The axes are those of Ferrandis Salvador at 124, 138 and 140. X points
// to the sea, Z towards the Grau. Ground plans follow the gate positions
// and order of the signs in the panoramas. Widths and drops are estimates.
// Each entry is [start along curb, shop id, optional viewing distance].
export const galleries=[
 {number:124,origin:[-203.766747,1637.317452,-.10735509],depth:8.08,back:1.55,
  lo:-17.48,hi:17.48,floor:-1.45,deck:1.88,
  stairs:[[-14.99,3.8],[-1.53,3.14,true],[14.93,3.8]],
  shops:[[-17.48,'el-punto',4.04],[-11.09,'local-souvenirs'],[-6.33,'tacos-3-mexicanos',3.57,-2.15],
    [2.41,'orca-services',5.73],[12.78,null]]},
 {number:138,origin:[-204.793106,1974.055338,.26770856],depth:9.96,back:2.99,
  lo:-20.95,hi:21.34,floor:-1.54,deck:1.8,
  stairs:[[-18.3,3.41,true],[-11.85,3.45],[.08,3.43],[18.75,3.57]],
  shops:[[-20.95,'bazar-pinilla',5.49,2.08],[-10.74,'el-sol-ferrandis-salvador'],
    [-5.59,'angelo-eurosol',5.38],[5.42,'marydor'],[10.57,'los-jijonencos-ferrandis-salvador']]},
 {number:140,origin:[-192.669367,2018.255338,.26770856],depth:13.12,back:3.37,
  lo:-19.35,hi:24.73,floor:-1.84,deck:1.54,
  stairs:[[-14.75,4.76],[3.92,4.39,true],[26.8,3.71]],
  shops:[[-19.35,'stivan',5.9],[-11.95,'dolores-cortes-playa'],[-6.96,'regalos-eva'],
    [-2.4,'souvenirs'],[2.92,null],[5.81,'isa'],[11.51,'frutas-verduras'],[16.58,'la-goldonera',4.01,-1.15]],
  // The patio turns the corner, along Carrer del Palmeral. It is at
  // the lower level all the way round the turn to the black fascias.
  corner:[[-13.12,24.73],[0,24.73],[0,29.94],[-21.45,42.59],[-31.44,35.63]],
  side:[[0,null],[4.67,'la-costa-souvenirs'],[10.23,'iberian-kebab',5.52],[16.56,null]]}
]

// The corner at Sénia Sevilla has food and shops on the lower level,
// with two terraces above. The small forecourt at 170 has a single stair.
export const ribaltaGalleries=[
 {number:152,origin:[-130.62463,2256.051753,.26137302],depth:9.84,back:7.48,
  lo:-12.84,hi:19.1,floor:-1.43,deck:1.9,rail:'#255c90',planters:[],seats:[],
  stairs:[[-9.12,3.54,true],[-2.13,3.06],[6.62,3.32],[13.93,3.67,true]],
  shops:[[-12.84,'frutas-paradis',4.14],[-3.72,'pasteleria-152',3.87],
         [3.71,'prensa-152',4.04],[10.61,'estetica-152',4.32]],
  upstairs:[[-12.84,1.28,'hula-hula-bar',-9.12],[1.28,19.1,'casa-sergio',13.93]]},
 {number:170,origin:[-65.828391,2498.249099,.28065246],depth:8.91,back:5.48,
  lo:-8.22,hi:3.64,floor:-1.03,deck:2.41,rail:'#fbfaf3',planters:[],seats:[],
  stairs:[[-3.69,3.87]],shops:[[-8.22,'b-i-ptanegra',4.98]]}
]

// The homes at 308 share one raised terrace. The restaurant and the surf
// school face the public sunken court to the north of the two main stairs.
export const senillarCourt={
 number:308,origin:[867.1,4117.8,.25341],depth:10.941,back:2.386,
 lo:-12.3,hi:21.5,floor:-1.28,deck:2.03,rail:'#3d4748',planters:[],seats:[],
 stairs:[[5.82,5.016],[13.74,3.664,true],[19.016,3.664,true]],
 landing:{edge:11.31,front:4.71},
 shops:[[-12.3,'pizzeria-l-etrusquino',7.19,-.17],[.104,'maui-sup-surf',6.14,.36],[11.31,null]]
}

const point=(o,x,z)=>offset(o,x,z).slice(0,2)
const centre=(p,q)=>p.map((t,i)=>(t+q[i])*.5)
const world=(o,p)=>p.map(([x,z])=>point(o,x,z))
export function courtUnits(court){
 const {origin,depth,back,lo,hi,shops,floor,deck,corner,side}=court
 const result=[]
 function row(o,list,end,d){
   for(const [i,[start,id,look,slide=0]] of list.entries()){
     const stop=list[i+1]?.[0]??end
     const w=stop-start,mid=(stop+start)/2,q=offset(o,0,mid)
     const distance=look??Math.min(depth-4.47,Math.max(3.43,.57*w+1.49))
     const p=world(q,[[0,w/2],[0,-w/2],[-d,-w/2],[-d,w/2]])
     result.push({id,q,p,w,d,top:deck,bottom:floor,walk:point(q,distance,slide),side:list===side})
   }
 }
 row(offset(origin,-depth,0),shops,hi,back)
 if(corner){
   const q=offset(origin,...corner[0]),end=corner.at(-1)
   q[2]+=Math.atan2(end[0]+depth,end[1]-hi)
   row(q,side,dist(corner[0],end),2.71)
 }
 if(court.number===138){
   const q=offset(origin,-depth,lo+3.99),w=7.98,d=6.01
   // The shop above Pinilla shares its ground footprint. Its separate
   // arrival is on the raised landing, reached by the northern stairs.
   result.push({id:'estanco-benisol',q,w,d,p:world(q,[[0,w/2],[0,-w/2],[-d,-w/2],[-d,w/2]]),
     top:deck+3.43,bottom:deck,walk:point(origin,-4.21,-18.3),raised:true})
 }
 for(const [a,b,id,u] of court.upstairs||[]){
   const q=offset(origin,-depth,(a+b)*.5),w=b-a,d=back
   result.push({id,q,w,d,p:world(q,[[0,w/2],[0,-w/2],[-d,-w/2],[-d,w/2]]),
     top:deck+3.45,bottom:deck,walk:point(origin,-4.14,u),raised:true})
 }
 return result
}
export const apron=(number,u)=>number===308?1.98:number===152||number===170?2.54:number===140?.6+Math.min(3.21,Math.max(0,(u-9.2)*.223)):.56
const stallsFor=courts=>courts.flatMap(court=>courtUnits(court).filter(u=>u.id).map(u=>({
 id:u.id,p:u.p,h:u.top-u.bottom,levels:1,arcade:{datum:court.origin,base:u.bottom,walk:u.walk,raised:u.raised}
})))
export const arcadeStalls=stallsFor(galleries)
export const ribaltaStalls=stallsFor(ribaltaGalleries)
export const senillarStalls=stallsFor([senillarCourt])
export const arcadeDoors=new Map(arcadeStalls.map(b=>[b.id,b.arcade.walk]))
arcadeDoors.set('la-rosa-de-los-vientos',point(galleries[0].origin,-4.08,-1.55))

export const tieredDoors=new Map([...arcadeDoors,...ribaltaStalls.concat(senillarStalls).map(b=>[b.id,b.arcade.walk])])

// Convex subtraction, preserving the original winding and interpolated
// height of the terrain triangles even where the quads cross sector seams.
function cutter(p){
 const xs=p.map(a=>a[0]),zs=p.map(a=>a[1])
 const x0=Math.min(...xs),x1=Math.max(...xs),z0=Math.min(...zs),z1=Math.max(...zs)
 const near=(x,z,r=0)=>x>=x0-r&&x<=x1+r&&z>=z0-r&&z<=z1+r
 const sides=p.map(([x,z],i)=>{
   const [u,v]=p[(i+1)%p.length]
   return a=>(u-x)*(a[2]-z)-(v-z)*(a[0]-x)
 })
 function subtract(poly,emit){
   for(const signed of sides){
     const inner=[],outer=[]
     let a=poly.at(-1),d=signed(a)
     for(const b of poly){
       const e=signed(b)
       if((e<0)!==(d<0)){
         const t=d/(d-e),c=a.map((n,i)=>n+t*(b[i]-n))
         inner.push(c);outer.push(c)
       }
       ;(e<0?outer:inner).push(b)
       a=b;d=e
     }
     if(outer.length>=3)emit(outer)
     if(inner.length<3)return
     poly=inner
   }
 }
 return {near,subtract,p}
}
export function courtyardLand(courts){
 const holes=courts.flatMap(c=>c.plans.map(cutter))
 const coords=holes.flatMap(h=>h.p),xs=coords.map(p=>p[0]),zs=coords.map(p=>p[1])
 const x0=Math.min(...xs),x1=Math.max(...xs),z0=Math.min(...zs),z1=Math.max(...zs)
 const near=(x,z,r=3.01)=>x>=x0-r&&x<=x1+r&&z>=z0-r&&z<=z1+r&&holes.some(h=>h.near(x,z,r))
 function cut(surface,a,b,c,d,shade){
   const x=(a[0]+c[0])/2,z=(a[2]+c[2])/2
   let polygons=[[a,b,c],[a,c,d]]
   for(const h of holes)if(h.near(x,z,3.01)){
     const pieces=[]
     for(const poly of polygons)h.subtract(poly,p=>pieces.push(p))
     polygons=pieces
   }
   for(const p of polygons)for(let i=2;i<p.length;i++){
     const a=p[0],b=p[i-1],c=p[i]
     if(Math.abs((b[0]-a[0])*(c[2]-a[2])-(b[2]-a[2])*(c[0]-a[0]))>1e-8)
       surface.tri(a,b,c,shade)
   }
 }
 return {near,cut}
}

export function shoppingCourts(height,obstacles,definitions=galleries){
 return definitions.map(c=>{
   const {origin:o,lo,hi,corner,floor,deck,depth}=c
   const datum=height(...o),land=datum+floor
   const units=courtUnits(c),walls=[],steps=[],edges=[],planters=[]
   const plans=[world(o,[[-depth,lo],[0,lo],[0,hi],[-depth,hi]])]
   if(corner)plans.push(world(o,corner))
   const solid=(kind,p)=>obstacles.push({p,arcade:kind})
   const block=(kind,q,w,l)=>solid(kind,footprint(q,w,l))
   const rear=corner?corner[2][1]:hi
   function wall(a,b,style='street'){
     const p=point(o,...a),r=point(o,...b),q=[...centre(p,r),Math.atan2(r[0]-p[0],r[1]-p[1])]
     const w=style==='street'?.274:.198,l=dist(p,r)
     walls.push({q,l,w,style})
     block('parapet',q,w,l)
   }
   // The railings have real openings, not invisible drops at the kerb.
   let start=lo
   for(const [u,w,up=false] of c.stairs){
     const a=u-w/2,b=u+w/2
     wall([0,start],[0,a]);start=b
     const curb=height(...point(o,0,u))-datum+.121,to=up?deck:floor
     const n=Math.ceil(Math.abs(to-curb)/.178)
     const run=n*(up?.284:.295),end=up?(c.landing?.front??(c.number===138?4.96:4.71)):run
     const dy=(to-curb)/n
     const y=i=>curb+dy*Math.min(i+1,n)
     steps.push({u,w,up,curb,to,run,n,dy,y,end})
     for(const k of [-1,1]){
       const z=u+k*w/2
       const q=offset(o,-end/2,z)
       block('handrail',q,end,.131)
       edges.push({u:z,end,curb,to,run,up})
     }
     if(up&&!c.landing)block('landing',offset(o,-end,u),.15,w)
   }
   wall([0,start],[0,rear])
   wall([-depth,lo],[0,lo],'side')
   if(corner){
     wall(corner[2],corner[3]);wall(corner[3],corner[4],'side')
   }else wall([0,hi],[-depth,hi],'side')
   if(c.landing){
     const {edge,front}=c.landing
     block('parapet',offset(o,-depth/2,edge),depth,.223)
     const gaps=steps.filter(s=>s.up)
     let stop=edge
     for(const {u,w} of [...gaps,{u:hi,w:0}]){
       const end=u-w/2
       if(end>stop)block('planter',offset(o,-front/2,(end+stop)/2),front,end-stop)
       stop=u+w/2
     }
   }
   for(const v of units)if(!v.id)solid('shutter',v.p)
   for(const [x,z,r] of c.planters??(c.number===124?[[-.71,-10.88,.75],[-.61,10.15,.625]]:
     c.number===138?[[-.78,-5.4,.832],[-.76,13.07,.83]]:[[-1.03,-7.77,.78],[-.974,19.41,.84],[-20.41,38.77,.69]])){
     const q=offset(o,x,z)
     block('planter',q,2*r,2*r)
     planters.push({q,r})
   }
   // Retractable shades cover the dining tables. Leave a second passage
   // between the fronts and the foot of the stairs, also around the bend.
   const seats=[]
   for(const [x,z,a=0] of c.seats??(c.number===124?[[-4.52,-16.46],[-4.54,-11.99],[-4.68,-6.29]]:
     c.number===138?[[-6.04,-3.53],[-5.65,3.07],[-5.8,12.74],[-5.79,15.46]]:
     [[-9.69,-17.55],[-9.69,-11.99],[-8.26,17.89],[-8.26,21.13],[-8.26,24.32],
       [-4.94,17.89],[-4.94,21.13],[-4.94,24.32],[-12.02,28.27,-1.028],[-15,30.05,-1.028]])){
     const q=offset(o,x,z)
     q[2]+=a
     block('table',q,1.05,1.93)
     seats.push(q)
   }
   const cs=Math.cos(o[2]),sn=Math.sin(o[2])
   function pavement(x,z){
     if(Math.abs(x-o[0])>37||Math.abs(z-o[1])>52)return
     const dx=x-o[0],dz=z-o[1],t=-(dx*cs-dz*sn),u=dx*sn+dz*cs
     if(t<0&&-t<apron(c.number,u)&&u>=lo&&u<=rear)return .123
     if(t>=0&&t<=depth&&u>=lo&&u<=hi||corner&&collides(plans[1],x,z,0)){
       const stair=steps.find(v=>Math.abs(u-v.u)<=v.w*.5&&t<=v.end)
       const landing=c.landing&&u>=c.landing.edge&&t>=c.landing.front
       const h=landing?datum+deck:stair?datum+stair.y(Math.floor(t*stair.n/stair.run)):land
       return h-height(x,z)
     }
   }
   return {...c,datum,land,units,plans,steps,walls,edges,planters,seats,pavement}
 })
}
