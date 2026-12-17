import {footprint,offset} from './ratlla.js'
import {diners} from './diners.js'

// x runs left to right across the mural. The road is at z=29 and
// the gates open from the car park on the left and the road in front.
export const salaBase=[-1053.4,1016.4,-Math.atan2(8.6,-1.2)]
export function salaPoint(x,z,a=0){
 const p=offset(salaBase,x,z)
 p[2]+=a
 return p
}
const c=Math.cos(salaBase[2]),sn=Math.sin(salaBase[2])
function relative(x,z){
 const u=x-salaBase[0],v=z-salaBase[1]
 return [u*c-v*sn,u*sn+v*c]
}
export const terrace={left:-17.36,right:-4.59,front:4.29,back:.36,top:3.58}
export const flight={x:-15.68,w:1.83,run:.318,n:20}
export const salaBays=Array.from({length:12},(_,i)=>salaPoint(-33.9+(i%6)*2.59,i<6?14.18:8.88,i<6?0:Math.PI))
export const foot=terrace.front+flight.run*flight.n
function pavement(x,z){
 if(x< -1067||x> -1049||z<996||z>1015)return 0
 const [u,v]=relative(x,z)
 if(v>=terrace.back&&v<=terrace.front&&u>=terrace.left&&u<=terrace.right)return terrace.top
 if(v>terrace.front&&v<foot&&Math.abs(u-flight.x)<=flight.w/2)
   return Math.ceil((foot-v)/flight.run)*terrace.top/flight.n
 return 0
}

export function salaPlan(map,obstacles,parked){
 if(!map.roads?.some(r=>r.id===23945576))return
 const items=[],dancers=[],{guests,join}=diners()
 function add(type,x,z,w,d,a=0,j=0){
   const p=salaPoint(x,z,a)
   items.push({type,p,w,d,j})
   if(w>0)obstacles.push({p:footprint(p,w,d),sala:type})
   return p
 }
 function run(type,x1,z1,x2,z2,d,j=0){
   return add(type,(x1+x2)/2,(z1+z2)/2,Math.hypot(x2-x1,z2-z1),d,Math.atan2(z1-z2,x2-x1),j)
 }
 // Frontage and separate box office on the car-park side.
 run('wall',-17.61,24.51,-7.11,24.51,.24)
 run('wall',-17.61,21.88,-17.61,24.51,.24)
 run('wire',-7.11,24.51,-1.71,24.51,.099)
 run('wire',2.08,24.51,17.41,24.51,.099)
 run('wire',17.41,24.51,17.41,1.14,.11)
 run('reeds',17.41,1.14,10.36,1.14,.18)
 run('reeds',10.36,1.14,10.36,-1.29,.155)
 run('reeds',17.26,17.93,11.76,17.93,.16)
 run('reeds',11.76,17.93,11.76,6.38,.16)
 run('reeds',11.76,6.38,4.76,6.38,.16)
 run('reeds',4.76,6.38,4.76,4.8,.162)
 run('wall',-17.61,7.42,-17.61,13.65,.242)
 run('barrier',-19.48,24.8,-19.48,22.72,.105)
 run('barrier',-19.48,14.01,-19.48,-9.62,.105)
 add('ticket',-17.93,19.77,3.98,1.62,-Math.PI/2)
 add('stone',-17.86,14.59,.48,.52)
 add('pot',-19.48,15.46,1.15,.88)
 add('pot',-19.48,22.06,1.25,1.19)
 add('cactus',-15.67,22.79,1.19,1.36)
 add('cactus',-8.28,23.25,1.27,1.35)
 // Railings surround the accessible terrace, except at the upper landing.
 const {left,right,front,back,top}=terrace
 for(const x of [left,right])run('upper',x,back,x,front,.148)
 for(const k of [-1,1]){
   const x=flight.x+k*flight.w/2
   run('handrail',x,front,x,foot,.155,k)
   run('upper',x,front,k===-1?left:right,front,.17)
 }
 run('upper',left,back,right,back,.141)
 for(const [j,x] of [-12.94,-9.78,-6.57].entries()){
   const p=add('above',x,1.63,1.78,.822,0,j)
   join('buddha-benicassim',p,p,top+.482,.599,20.49+j*.23,2.4,true,j===1?1:0)
 }
 add('figure',8.69,11.86,6.88,4.53,-1.486)
 for(const [j,[x,z]] of [[-13.49,12.76],[-4.1,10.63],[2.67,18.19],[6.06,5.04],[13.88,14.42],[-14.01,15.46],[15.2,3.67]].entries())
   add('palm',x,z,j===1?1.09:1.22,j===1?1.09:1.22,0,j)
 for(const [j,z] of [2.26,4.79,7.34,9.45,12.37,16.58].entries())add('tree',16.12,z,.47,.47,0,j)
 // The pergola, the DJ booth and the long bar leave a free route
 // down the middle, even with both rows of tables occupied.
 for(const x of [-3.88,3.86])add('post',x,4.59,.169,.169)
 add('counter',-.12,1.94,7.24,.879)
 add('bar',-9.17,19.44,11.26,2.21,Math.PI)
 add('desk',-11.99,10.36,3.5,1.09,Math.PI/2)
 for(const z of [7.85,12.77])add('speaker',-11.99,z,.91,.89,Math.PI/2)
 for(const [j,[x,z,a]] of [[-8.95,6.16,0],[-5.74,6.17,0],[4.19,15.79,.61],[3.78,8.28,1.3],[-11.12,15.96,.28],[-6.84,16.08,-.13]].entries()){
   const p=add('seat',x,z,1.8,.915,a,j)
   join('buddha-benicassim',p,p,.475,.601,20.53+j*.11,3.32,true,j%3===0?1:0)
 }
 for(const [j,[x,z,a]] of [[-9.8,9.66,1.46],[-8.26,9.76,4.8],[-8.87,11.45,-.66],[-7.32,12.13,2.93],
   [-6.15,10.78,-1.3],[-5.2,13.12,1.74],[-3.73,13.56,-1.77],[-3.88,15.05,-.2],[-1.85,9.84,-1.1],
   [1.73,7.76,-.85],[.67,7.36,1.1],[2.1,12.3,1.44],[3.41,12.57,-1.3],[-12.93,11.53,1.91]].entries()){
   const p=salaPoint(x,z)
   dancers.push({type:'party',venue:'buddha-benicassim',p:p.slice(0,2),a:a-p[2],seed:((j+1)*.71937)%1,
     v:0,style:j===13?'dj':['wave','pulse','sway','pulse','reach'][j%5],
     from:j===13?20.5:20.81+(j%6)*.187,to:j===13?3.35:3.21-(j%5)*.11})
 }
 for(const j of [0,2,4,6,8,10]){
   const p=salaBays[j]
   parked.push({p:p.slice(0,2),a:Math.PI-p[2],seed:((j*23+6)%79)/79,v:0,parked:true,sala:true})
   obstacles.push({p:footprint(p,1.88,4.29),parked:true,sala:'car'})
 }
 function reserved(x,z){
   if(x< -1087||x> -1027||z<971||z>1040)return false
   const [u,v]=relative(x,z)
   return u>=-40&&u<=19.1&&v>=-19&&v<=25
 }
 // Verger strips, the lane beside the N-340 and the open fields
 // around it. The paths in the map divide the individual plots.
 const fields=[
   ['grassland',[-1116,935],[-1099,947],[-1106,996],[-1120,997]],
   ['scrub',[-1120,1004],[-1102,1004],[-1115,1098],[-1127,1098]],
   ['grass',[-1128,1108],[-1117,1110],[-1125,1160],[-1134,1159]],
   ['grassland',[-1135,1165],[-1126,1166],[-1133,1212],[-1141,1211]],
   ['orchard',[-1167,956],[-1141,915],[-1129,916],[-1126,994],[-1151,991]],
   ['grassland',[-1176,980],[-1169,959],[-1155,993],[-1180,1001]],
   ['farmland',[-1181,1014],[-1154,1005],[-1130,1008],[-1131,1052],[-1188,1048]],
   ['grassland',[-1188,1051],[-1132,1054],[-1135,1100],[-1190,1094]],
   ['grassland',[-1192,1103],[-1169,1106],[-1171,1156],[-1192,1154]],
   ['scrub',[-1167,1107],[-1134,1109],[-1140,1159],[-1168,1155]],
   ['orchard',[-1187,1164],[-1142,1167],[-1147,1214],[-1188,1211]],
   ['garden',[-1069,960],[-1034,963],[-1046,972],[-1071,968]]
 ].map(([kind,...points])=>[kind,points])
 const lamps=[[-8.75,10.43,3.54],[4.32,11.38,4.52]].map(([x,z,h])=>[...salaPoint(x,z).slice(0,2),h])
 return {items,guests,dancers,reserved,pavement,lamps,fields}
}
