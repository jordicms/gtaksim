import {diners} from './diners.js'
import {offset,footprint} from './ratlla.js'

export const alley=[-1056,412.727,.0785],gate=[-1004.25,418.6,Math.PI+Math.atan2(5.6,5.7)]
export const house=[-995.75,422.6,Math.PI+Math.atan2(1.4,15.7)]
export const bodega=[-1116.15,418.3,Math.PI/2+Math.atan2(4.7,39.6)]
export const bays=[-14,-7.33,-.66,6.01,12.68]
const half=Math.PI/2

export function gualPlan(map,obstacles,parked){
 if(!map.roads?.some(r=>r.id===24020175))return
 const items=[],{guests,join}=diners()
 function add(origin,type,x,z,w,d,a=0,data={}){
   const p=offset(origin,x,z)
   p[2]+=a
   const item={p,w,d,type,...data}
   items.push(item)
   obstacles.push({p:footprint(p,w,d),gual:type})
   return p
 }

 // The central grille ends in two short returns. The doors fold back
 // towards the garden. Keep the centre line open to pedestrians.
 for(const s of [-1,1]){
   for(const [j,x] of [2.209,5.641,9.073,12.505,15.937,19.369].entries()){
     const trim=s>0&&j===5?.392:0
     add(bodega,'bodega-pier',(x-trim)*s,11.337,.448,.443,0,{lamp:j===0})
     if(j)add(bodega,j===1?'bars':'stucco',(x-1.716-trim*.5)*s,11.337,2.978-trim,.266)
   }
   add(bodega,'leaf',s*1.952,10.125,.107,1.869)
   add(bodega,'araucaria',s*7.283,7.719,.99,.961)
   add(bodega,'yucca',s*15.3,4.729,.748,.78)
   add(bodega,'lamp',s*5.126,14.289,.16,.16,Math.PI)
   for(let j=0;j<3;j++)add(bodega,'olive',s*(4.025+j*6.919),13.619,.626,.626,0,{redondo:true})
 }
 for(let j=0;j<3;j++)add(bodega,'rack',-4.856+j*1.012,15.366,.089,1.166)
 for(const s of [-1,1]){
   add(alley,'stone',-37.781,s*4.48,1.874,1.207)
   add(alley,'palm',-38.427,s*2.661,.458,.458,0,{j:s+22})
   add(alley,'hedge',-34.411,s*3.411,.912,.893)
   add(alley,'bollard',-41.606,s*6.212,.173,.173)
 }
 add(alley,'turn',-39.768,-4.198,.132,.132,half)
 add(alley,'box',-39.709,2.914,1.074,.674,half)

 // Both lanes go down to Castelló. Break the planted bands at both
 // zebras and leave the middle 3.2 m open from Bodolz to the avenue.
 for(const side of [-1,1]){
   const turn=side>0?Math.PI:0
   for(const [j,x] of [-32.83,-27.13,-16.46,-10.97,-5.48,0,5.48,10.97,16.46,25.86].entries())
     add(alley,'palm',x,side*2.568,.433,.433,0,{j:j*2+(side===1?1:0)})
   for(const x of [-24.58,2.77,23.43])add(alley,'lamp',x,side*2.172,.153,.153,turn)
   for(const x of [-29.98,-8.18,13.71])add(alley,'bench',x,side*2.136,1.959,.634,turn)
   add(alley,'bin',-17.91,side*2.043,.394,.387,turn)
   add(alley,'prohibited',28.43,side*2.897,.141,.141,half)
   // Keep the garage and the near side of the school accessible.
   for(const [j,x] of bays.entries()){
     if(side>0&&j===1||side<0&&j===2)continue
     const [u,v]=offset(alley,x,side*9.144)
     const seed=(j*31+(side>0?8:54))%97/97
     parked.push({p:[u,v],a:half-alley[2],v:0,parked:true,gual:true,seed})
     obstacles.push({p:footprint([u,v,alley[2]],4.29,1.88),gual:'car',parked:true})
   }
 }
 for(const [j,x] of [-25.65,-17.29,-9.873,6.638,19.511].entries())
   add(alley,'orange',x,-10.737,.472,.473,0,{j})
 for(const x of [-17.2,2.91,13.28,24.08])add(alley,'orange',x,10.911,.47,.47,0,{j:Math.round(x+36)})
 for(const x of [-10.999,9.21])add(alley,'lamp',x,-10.381,.152,.152)
 add(alley,'lamp',18.41,10.683,.152,.152,Math.PI)
 add(alley,'bench',17.24,10.712,1.94,.634,Math.PI)
 add(alley,'bin',-11.861,-10.77,.392,.412)

 // Openings on each side of the woven screens. The central mesh stays
 // shut. The right pier holds the menu on the face visible from outside.
 for(const k of [-1,1])for(const x of [1.907,3.966])
   add(gate,'pier',x*k,0,.423,.433,0,{menu:x>3&&k>0})
 add(gate,'mesh',0,0,3.384,.127)
 const wall=(a,b,n)=>{
   const [x,z]=a,[u,v]=b,frame=[x,z,Math.atan2(z-v,u-x)]
   const w=Math.hypot(u-x,v-z)/n
   for(let j=0;j<n;j++){
     const m=j===0?.054:0
     add(frame,'wall',(j+.5)*w+m,0,w-.4-2*m,.299)
     add(frame,'pier',(j+1)*w,0,.388,.411)
   }
 }
 wall([-1007.1,421.4],[-1008.5,435.5],4)
 wall([-1001.4,415.8],[-973.5,413.2],8)
 for(const [x,z] of [[-1012.84,418.82],[-1013.47,425.93],[-1014.33,435.33],[-994.4,412.14],[-981.14,410.87]])
   add([x,z,.09],'olive',0,0,.592,.611)
 add([-1011.47,429.68,1.469],'bench',0,0,1.98,.61)
 add([-1011.39,432.09,1.469],'bin',0,0,.41,.42)
 // El primer bolardo público quedaba 31 cm dentro del asfalto de la curva.
 for(const [x,z] of [[-1015.39,413.94],[-1016.5,417.81],[-1016.9,421.03],[-1009,411.37],[-1001.85,410.85]])
   add([x,z,.091],'bollard',0,0,.191,.191)
 // Service aisle alongside the house and a straight path from the
 // gate to the door. The awning ends before the two lattice panels.
 for(const x of [-8.35,-4.97,-1.94])add(house,'column',x,3.993,.124,.124)
 for(const [i,[x,z,a=0]] of [
   [-7.109,2.363],[-3.63,2.363],[-7.109,5.261],[-3.63,5.261],
   [3.62,1.866],[6.241,1.866],[9.827,-1.618,half],[9.827,-4.394,half]
 ].entries()){
   const p=add(house,'table',x,z,1.632,.828,a,{i})
   join('mara-brasa',p,p,.45,.573,13.09,16.21,true,i===2?-1:0)
   if(i!==5)join('mara-brasa',p,p,.45,.573,20.14,23.72,true,i%4===0?1:0)
 }
 add(house,'parasol',5.38,.764,.49,.5)
 for(const [x,z] of [[-9.663,2.754],[-9.64,5.628],[-1.777,1.122],[1.83,.861],[8.49,.044],[8.983,-6.638]])
   add(house,'leaves',x,z,.728,.733)
 add(house,'olive',-12.14,-3.22,.671,.691)
 add(house,'olive',-15.67,1.316,.671,.691)
 const reserved=(x,z)=>x> -1119&&x< -1092&&z>396&&z<437||
   x> -1099&&x< -1025&&z>397&&z<427||
   x> -1018&&x< -972&&z>408&&z<436
 return {items,guests,reserved}
}
