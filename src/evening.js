import {dist,yaw} from './geo.js'
import {offset,footprint} from './ratlla.js'

// Awnings are separate from the walls on the station square. Measure
// posts, seating and gaps in one frame so the route through them stays
// open when the geometry is streamed in or out.
export const canopies=[
 {name:'corb',p:[-859.98,-165.83,1.6243],width:8.46,depth:2.66},
 {name:'vicente',p:[-859.31,-153.55,1.6243],width:9.51,depth:2.72}
]
// The existing parcel edge continues round the corner in front of the former Tobiko, now Tasca Instinto.
// Replace only those short railings which are drawn by the garden below.
export const clubGarden=(x,z)=>x> -837&&x< -819&&z> -600.2&&z< -577
export const fence=[-836.2,-578.1,.9576]
export const plazaLeft=[-1078.8,-122],plazaTop=[-1032.6,-177]
export const plazaRight=[-1037.7,-166.9],plazaFoot=[-1055.6,-119.8]
export const at=(a,b,t,d=0)=>{
 const n=dist(a,b),u=(b[0]-a[0])/n,v=(b[1]-a[1])/n
 return [a[0]+u*t-v*d,a[1]+v*t+u*d,-Math.atan2(v,u)]
}
// Small wall-mounted lanterns fitted to the parcel edges of the
// narrow streets. Keep their brackets above street-level shutters.
export const wallLamps=[
 [-845.604,-127.959,4.791,3.01],[-859.757,-112.352,1.616,3.48],
 [-859.429,-93.171,1.51,3.44],[-860.128,-81.288,1.508,3.43],
 [-865.424,-67.497,3.053,3.07],[-870.848,-76.19,6.205,3.4],
 [-879.529,-68.743,3.042,3.05],[-888.813,-77.625,6.211,3.43],[-897.342,-71.267,3.051,3.04],
 [-971.432,-84.949,6.198,3.42],
 [-1004.562,-.81,5.756,3.44],[-1019.291,.672,2.618,3.06],
 [-1027.292,-15.224,5.733,3.51],[-1046.046,-13.27,2.751,3.04],
 [-1053.107,-30.621,5.746,3.04],[-1064.922,-19.733,2.837,3.47],
 [-1066.056,-44.726,4.53,3.04],[-1070.189,-63.855,1.373,3.44],
 [-1059.449,-80.098,4.525,3.49],[-1064.571,-93.229,1.396,3.46],
 [-1054.81,-108.735,4.526,3.48],[-1062.061,-118.044,3.078,3.45]
]

// The dining chairs and the seated poses use the same local axes.
// Each party shares a time window and fills existing seats only.
export function chairPlace(p,i){
 const a=Math.PI*(i%2)+(i>=2?Math.PI*.5:0)
 const chair=offset(p,.562*Math.cos(a),-.562*Math.sin(a))
 chair[2]+=a
 return chair
}
const parties=[
 [0,[0,1],18.3,1],[1,[0,1],19.75,1.5],[2,[1,3],12.35,16.3],
 [3,[0,1,2],19.9,23.3],[5,[0,1],20.5,23.6],[6,[0,1],11.32,16.1],
 [7,[0,1,3],18.95,23.25],[8,[0,1],18,23],[9,[1,2],10,15],
 [10,[0,3],19.85,.45],[11,[0,1],11,16.75]
]
function diners(items){
 const tables=items.filter(o=>o.type==='table')
 const guests=[]
 for(const [index,seats,from,to] of parties)for(const i of seats){
   const {p}=tables[index],seat=chairPlace(p,i)
   const seed=(index*.407+i*.531+.171)%1
   guests.push({type:'diner',p:seat.slice(0,2),a:yaw(seat,p),origin:p.slice(0,2),
     seed,v:0,from,to,table:index,seat:i})
 }
 return guests
}
export function seatedAt({from,to},hour){
 return from<to?hour>=from&&hour<to:hour>=from||hour<to
}

export function eveningPlan(map,obstacles=[]){
 if(!map.roads.some(r=>r.id===46581984))return
 const items=[]
 const add=(type,p,w=.18,d=w,extra={})=>{
   items.push({type,p,...extra})
   if(w>0)obstacles.push({p:footprint(p,w,d),evening:type})
 }
 const pot=(p,w=.98)=>add('pot',p,w,.46,{w})
 const table=(p,chairs=2)=>add('table',p,1.5,chairs>2?1.54:.79,{chairs})
 const lamp=(p,h=3.82)=>add('lamp',p,.17,.17,{h})
 for(const {p,width:w,depth:d,name} of canopies){
   const closed=name==='vicente'
   for(const k of [-1,1])for(const x of [-w/2+.065,-1.35,1.35,w/2-.065])
     add('post',offset(p,x,k*(d/2-.065)),.116,.116,{base:p})
   for(const x of closed?[-3.73,-1.91,1.91,3.73]:[-2.75,2.75])
     table(offset(p,x,0),closed?4:2)
   if(closed){
     for(const x of [-6.38,-9.22]){
       const q=offset(p,x,-.08)
       add('shade',q,.083,.083)
       table(q,4)
     }
     pot(offset(p,-10.51,.45),.87)
   }else{
     for(const x of [-1.34,1.34])pot(offset(p,x,-.89),1.26)
   }
 }
 lamp([-857.26,-132.12,0])
 lamp([-858.36,-173.36,0])
 // Café terrace facing the lower end of the triangular plaza.
 for(const x of [-1070.1,-1067.3,-1061.4,-1058.6]){
   const p=[x,-125.85+(x+1067)*.09,-.09]
   table(p,4)
   if(x===-1070.1||x===-1058.6)add('shade',p,.08,.08)
 }
 for(const [x,z] of [[-1067.2,-129.4],[-1058.7,-134.1],[-1046.4,-157.4]])add('tree',[x,z,0],.46,.46,{h:5.72})
 for(const p of [[-1064.41,-132.2,.87],[-1053.66,-137.7,1.21]])add('bench',p,1.91,.54)
 lamp([-1058.93,-130.39,0],4.22)
 lamp([-1048.25,-149.6,0],4.28)
 for(let t=10;t<=46;t+=3.13)add('sphere',at(plazaRight,plazaFoot,t,3.15),.47)
 // At the high end of Els Dolors and in Barberà the kerb is flush.
 // Leave the corners and the straight approaches to the doors clear.
 for(const [a,b,ts] of [
   [[-969.7,-80.3],[-903.4,-74.4],[2,5,8,11,15,18,22,25,30,34,37,42,45,49,53,56,60,63]],
   [[-1093.8,89.2],[-1104.2,147],[1,4,8,11,15,18,21,24,28,31,34,38,41,44,48,51,54]]
 ]){
   for(const t of ts)for(const k of [-1,1])add('bollard',at(a,b,t,k*2.52),.104)
   for(const [u,k] of [[6.5,1],[27,-1],[40,1]])lamp(at(a,b,u,2.79*k),3.38)
 }
 add('tree',[-941.2,-81.13,0],.29,.29,{h:3.74})
 add('tree',[-1099.34,100.34,0],.34,.34,{h:4.27})
 // Two gates in the surveyed patio wall. Leave a walk through the
 // garden to the arched door and a separate approach to the restaurant.
 for(const [from,to] of [[0,5.17],[7.54,16.56],[19.1,26.06]]){
   const span=to-from
   add('fence',offset(fence,(to+from)/2,0),span,.37,{span})
 }
 for(const u of [5.17,7.54,16.56,19.1]){
   const dark=u>12
   add('pier',offset(fence,u,0),.48,.46,{dark})
 }
 for(const [x,z,h] of [[-829.2,-580.43,7.36],[-826.33,-586.7,6.52],[-822.5,-588.43,5.8],
   [-821,-594.85,7.53],[-824.9,-577.95,6.17],[-827.3,-574.46,7.02]])
   add('palm',[x,z,0],.44,.44,{h})
 return {items,guests:diners(items)}
}
