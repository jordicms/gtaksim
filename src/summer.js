import {nearStone} from './groynes.js'
import {towerGardens} from './estates.js'
import {beachCourts} from './beachCourts.js'
import {lineX,segment,dist,collides,yaw,random,buildingIndex} from './geo.js'
import {footprint,offset,localPoint} from './ratlla.js'
import {crossSection} from './heliopolis.js'
import {tideSections} from './strand.js'

// Positions on OpenStreetMap in the same local coordinates as benicassim.json.
export const showers=[
 [14424113523,176.2,2940.1],
 [14424113522,301.1,3124.9],
 [14424113521,335,3190.8],
 [14424113520,392.5,3283.4],
 [14424113519,424.2,3336.4],
 [14424113518,464,3401.7],
 [14424113517,599.7,3614.8],
 [14424113516,631.6,3664.8]
]
const publicAccess=[2846.7,2955.5,2976,3077.5,3123.6,3142,3192,3212.7,3283.8,3356.4,3427.5,3478.4,3504.1,3621.4]
const xert=3077.5
// The permits specify the size and apartment number. Pick a tangent
// to the actual high-water mark to keep the rows out of both inlets.
const sites=[
 ['H-19',[293,2993.3],[349,2957.2],.46],
 ['H-28',[649.4,3438.3],[634.5,3521.9],.6]
]
function rentals(fixture){
 const shade=[]
 for(const [id,[x,z],[u,v],k] of sites){
   const coast=[x+(u-x)*k,z+(v-z)*k,Math.atan2(u-x,v-z)]
   const base=offset(coast,-12.75,0)
   const hut=offset(base,-8.25,10)
   fixture('kiosk',hut,3.98,3.96)
   const parasols=[]
   for(let i=-1;i<=1;i++)for(let j=0;j<8;j++){
     const p=offset(base,i*4.12,(j-3.5)*4)
     fixture('shade',p,2.1,2.42)
     parasols.push(p)
   }
   shade.push({id,base,hut,parasols})
 }
 return shade
}
// Private sunshades are a summer scene, not occupied rental sites.
// Leave space for walkers between small groups, the shoreline, crossings,
// beach games and the two rental areas. The mast alone blocks walking.
function privateShade(at,width,sand,near,items,fixture,games){
 const rng=random(82790),crowd=[],obstacles=buildingIndex(items)
 for(let t=2824;t<3670;t+=9+rng()*18){
   const depth=width(t)
   for(let j=0;j<2;j++){
     const d=depth-(j===0?10+rng()*13:25+rng()*16)
     const q=at(t+rng()*5,d)
     q[2]+=(rng()-.5)*.81
     const [x,z]=q
     if(d<22||near(x,z,3.8)||nearStone(x,z,9)||obstacles(x,z,4.24))continue
     if(games.some(([p,r])=>dist(p,q)<r)||crowd.some(({p})=>dist(p,q)<5.33))continue
     if(!footprint(q,9,10).every(sand))continue
     const two=rng()<.72,colour=Math.floor(4*rng())
     fixture('umbrella',q,.128,.128)
     crowd.push({p:q,two,colour})
   }
 }
 return crowd
}

function library(at,fixture){
 const base=at(3053.1,19.1)
 const grove=[],seats=[]
 for(const [z,ds] of [
   [-12.2,[14,18,23,29,33]],[-8.37,[16,20,25,31]],[-5.66,[13.61,18.3,25.9,32.4]],
   [-2.4,[30.4]],[.16,[33.4]],[2.5,[30.2]],[5.7,[14.4,19.1,23.4,28.7,32.52]],
   [8.6,[16.74,21.5,26.8,31.28]],[11.52,[13.8,18.46,24.6,29.3,33.4]]
 ]){
   for(const d of ds){
     const p=offset(base,d-19.1,z)
     grove.push({p,h:7.8+1.91*Math.sin(13*d+z)})
     fixture('palm',p,.47,.47)
   }
 }
 // Leave both the counter and the centre aisle of the reading room free.
 for(const x of [3.8,7.44])for(const z of [-2.14,2.14]){
   const p=offset(base,x,z)
   seats.push(p);fixture('reading',p,1.08,2.33)
 }
 for(const x of [2.41,8.92])for(const z of [-4.16,4.16])fixture('post',offset(base,x,z),.14,.14)
 return {base,grove,seats}
}
function restaurant(at,fixture){
 const origin=at(2918.2,-13.35),tables=[],posts=[]
 for(const x of [-3.48,-.5,2.61,5.24])for(const z of [-6.28,-3.42,3.42,6.28]){
   const p=offset(origin,x,z)
   fixture('cafe',p,1.04,2.02)
   tables.push(p)
 }
 for(const x of [-4.66,1.01,6.46])for(const z of [-7.56,-.92,.92,7.56]){
   const p=offset(origin,x,z)
   fixture('post',p,.105,.105);posts.push(p)
 }
 const card=offset(origin,6.86,1.64)
 fixture('card',card,.49,.79)
 return {origin,tables,posts,card}
}

// The same local frame and chair spacing as the four open-air spaces.
// The height is that of the hip at rest relative to the original floor,
// including the raised deck. No independent actor positions on a road.
function terraceGuests(cafe,books,{dining,tartufo,columbretes}){
 const guests=[]
 function join(venue,origin,table,sitting,gap,from,to,across=false,only=0){
   for(const k of [-1,1]){
     if(only&&only!==k)continue
     const p=offset(table,across?k*gap:0,across?0:k*gap).slice(0,2)
     guests.push({type:'diner',venue,p,a:yaw(p,table),table:table.slice(0,2),sitting,origin:origin.slice(0,2),
       seed:((guests.length+1)*.71937)%1,v:0,from,to})
   }
 }
 for(const i of [1,2,4,7,9,10,12,15]){
   const b=cafe.tables[i]
   join('bora-bora',b,b,.658,.741,i%3===0?17:9.12,i%3===1?16.45:23.1)
 }
 for(const i of [0,1,3]){
   const b=books.seats[i]
   join('biblioteca-del-mar-heliopolis',b,b,.694,.875,10,14.01,false,i===1?0:-1)
   if(i<2)join('biblioteca-del-mar-heliopolis',b,b,.694,.875,17.26,19.5,false,1)
 }
 for(const k of [-1,1]){
   const far=k>0
   for(const z of [-4.6,-1.617,1.617,4.6]){
     if(far&&Math.abs(z)<2)continue
     join('2000',dining,offset(dining,4.71+2.108*k,z),1.352,.747,z<0?11.27:12.45,16.42)
     if(far||z>0)join('2000',dining,offset(dining,4.71+2.108*k,z),1.352,.747,20.54,23.28)
   }
   for(const z of [k*2.36,k*5]){
     const b=offset(tartufo,3.603,z)
     join('il-tartufo',tartufo,b,.695,.747,Math.abs(z)>3?11.96:12.56,16)
     join('il-tartufo',tartufo,b,.695,.747,19.582,23.56)
   }
   for(const x of [2.41,5.25,8.096]){
     const b=offset(columbretes,x,k*1.819)
     join('columbretes',columbretes,b,.728,.69,x===5.25?16.38:10.35,20.49,true)
   }
 }
 return guests
}

function forecourts(at,fixture,height){
 const hawai=at(2931.13,-6.27),kon=at(3022.45,-6.102)
 const swing=at(2944,-14.53)
 const landings=[]
 const steps=[...Array.from({length:7},(_,i)=>[-.222-i*.417,.427,.146+i*.114]),[-5.745,5.23,.83]]
 // Continue down to the garden at the rear of the two entrance walls.
 for(let i=0;i<6;i++)steps.push([-8.56-i*.402,.407,.739-.107*i])
 for(const [x,w,y] of steps)landings.push({p:footprint(offset(hawai,x,0),w,3.98),top:height(...hawai)+y})
 for(const k of [-1,1]){
   fixture('gate',offset(kon,-.04,k*3.92),.56,3.48)
   fixture('fence',offset(kon,-3.942,k*2.38),4.34,.126)
   fixture('wall',offset(hawai,-.05,k*4.99),.58,5.94)
   fixture('wall',offset(hawai,-4.257,k*2.107),8.36,.355)
   fixture('swing',offset(swing,0,k*2.46),2.93,.18)
   fixture('seat',offset(swing,0,k*1.12),.51,.84)
 }
 fixture('wall',at(2947.7,-6.165),.287,21.92)
 const lawns=[
   [at(2931.1,-19.93),7.82,13.43],
   [at(2946.2,-19.37),9.56,20.45],
   [at(2946.2,-10.65),7.95,20.45],
   [at(3016.48,-14.5),16.7,7.44],[at(3028.35,-14.5),16.7,7.24]
 ]
 const palms=[]
 for(const k of [-1,1]){
   for(const x of [-12.4,-7.2])palms.push([offset(hawai,x,6.31*k),x< -8?10.86:8.249])
   palms.push([offset(kon,-4.47,k*5.73),8.74])
 }
 for(const [p] of palms)fixture('palm',p,.5,.5)
 return {hawai,kon,swing,steps,palms,lawns,landings}
}

export function summerPlan(map,obstacles=[],height=()=>0){
 if(!map.roads.some(r=>r.id===55378185)||!map.shore?.length)return
 const at=crossSection(map),tide=tideSections(map.shore)
 const paths=[],items=[]
 const fixture=(kind,p,w,l)=>{
   const q={p:footprint(p,w,l),summer:kind}
   obstacles.push(q);items.push(q)
 }
 const sand=([x,z])=>x<lineX(map.shore,z)||tide.land(x,z,0)
 function width(t){
   const base=at(t)
   for(let d=12;d<190;d+=.25)if(!sand(offset(base,d,0)))return d
   return 190
 }
 // Cross the wall at an opening. A flat continuation runs across the
 // last few mattes on the accessible route at the foot of carrer de Xert.
 for(const t of publicAccess){
   const w=t===xert?2.4:t===3504.1?1.89:1.55
   const start=at(t,11.86),end=at(t,width(t)-(t===xert?2.65:6.4))
   const p=[start.slice(0,2),end.slice(0,2)]
   paths.push({t,w,p,length:dist(...p)})
 }
 const near=(x,z,r=0)=>z>2725&&z<3683&&x>30&&paths.some(({w,p:[a,b]})=>
   z>=b[1]-r-w&&z<=a[1]+r+w&&segment(x,z,a,b).d<=w*.5+r)
 const showersAt=showers.map(([id,x,z])=>{
   const [t]=localPoint(at,x,z),p=[x,z,at(t)[2]]
   fixture('shower',p,.31,.31)
   return {id,p}
 })
 const toilets=[[3059154352,at(3097.7,9.96)],[3059154347,at(3519.6,9.52)]]
 for(const [,p] of toilets)fixture('wc',p,1.95,2.42)
 const towers=[at(3146.5,24),at(3522.1,25)]
 for(const p of towers)fixture('lifeguard',offset(p,-.77,0),4.61,2.58)
 const ball=at(3108.2,38)
 for(const dz of [-4.81,4.81])fixture('net',offset(ball,0,dz),.19,.19)
 const goal=at(3577.6,36)
 for(const dz of [-12,12])fixture('goal',offset(goal,0,dz),5.68,1.28)
 const access=at(xert,27)
 // Two short sides remain open to the 2.4 m mat at the front.
 const awning=offset(access,0,-6.61)
 for(const dx of [-5,0,5])for(const dz of [-2.5,2.5])fixture('post',offset(awning,dx,dz),.14,.14)
 const shed=offset(access,-8.26,5)
 fixture('access',shed,4,5)
 const waterPark=at(3337.2,width(3337.2)+58)
 const locker=at(3337.2,21)
 fixture('tickets',locker,3.15,5.76)
 const books=library(at,fixture),cafe=restaurant(at,fixture)
 const stops=beachCourts(at,fixture,height),gardens=towerGardens(at,fixture)
 const shade=rentals(fixture),courts=forecourts(at,fixture,height)
 const picnics=privateShade(at,width,sand,near,items,fixture,[
   [goal,18],[ball,15],[books.base,17],[stops.columbretes,20],[awning,13],[locker,8]
 ])
 const platforms=[
   footprint(offset(books.base,5.6,0),6.9,8.51),
   footprint(offset(awning,0,1.38),10.23,8.06),
   footprint(offset(cafe.origin,1,0),11.56,15.46)
 ]
 // Reserve the sand and the private forecourts for the measured fixtures.
 const reserved=(x,z)=>{
   if(z<2720||z>3690||x<14||x>730)return false
   const [t,d]=localPoint(at,x,z)
   return t>=2805.5&&t<3677.1&&(d>11.8||gardens.contains(t,d)||d>-24.6&&(t>2908&&t<2957||t>3016&&t<3029))
 }
 const pavement=(x,z)=>{
   const raised=stops.pavement(x,z)
   if(raised)return raised
   if(x<85||z<2720||z>3690)return 0
   if(near(x,z))return .099
   if(gardens.pathAt(x,z))return .092
   if(z>2920&&z<2960&&x<170){
     const stair=courts.landings.find(t=>collides(t.p,x,z,0))
     if(stair)return stair.top-height(x,z)
   }
   return platforms.some(p=>collides(p,x,z,0))?.105:0
 }
 return {at,paths,items,showers:showersAt,toilets,towers,ball,goal,awning,shed,waterPark,locker,
   books,cafe,shade,picnics,courts,stops,gardens,sand,near,pavement,reserved,guests:terraceGuests(cafe,books,stops)}
}
