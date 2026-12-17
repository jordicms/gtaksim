import {footprint,offset} from './ratlla.js'
import {frontGarden} from './fraresHomes.js'
import {diners} from './diners.js'

// Origin on the bowling alley entrance. The public walk crosses the
// parking strip. The entrance to the terrace opens off its right side.
export const bolera=[-816.9,886.15,-Math.atan2(1.9,16.3)]
export const fraresKerb=x=>25.65+x*.107
export const fraresBays=[-13.04,-10.07,-7.1,-4.13,4.13,7.1,10.07,13.04,16.01,18.98,21.95,24.92,27.89,30.86,33.83]
export const onFrares=(x,z=0)=>{const p=offset(bolera,x,fraresKerb(x)+z);p[2]-=Math.atan(.107);return p}

export function ocioPlan(map,obstacles,parked){
 if(!map.roads?.some(r=>r.id===224867479))return
 const items=[],{guests,join}=diners()
 frontGarden(obstacles)
 function add(type,x,z,w,d,a=0,j=0){
   const p=offset(bolera,x,z)
   p[2]+=a
   items.push({type,p,w,d,j})
   obstacles.push({p:footprint(p,w,d),ocio:type})
   return p
 }
 function run(type,x1,z1,x2,z2,d,j=0){
   const w=Math.hypot(x2-x1,z2-z1)
   add(type,(x1+x2)/2,(z1+z2)/2,w,d,Math.atan2(z1-z2,x2-x1),j)
 }
 // A separate service gate at the side of the three palm trees.
 run('service',-15.98,-44.65,-15.98,4.33,.25)
 run('slide',-15.98,4.33,-15.98,11.86,.12)
 run('rail',-15.98,11.86,-15.98,fraresKerb(-15.98),.215)
 run('rail',-15.98,fraresKerb(-15.98),-1.6,fraresKerb(-1.6),.215)
 run('reeds',1.6,fraresKerb(1.6),36.18,fraresKerb(36.18),.214)
 run('reeds',36.18,fraresKerb(36.18),41.6,10.42,.214)
 run('service',41.6,10.42,41.6,-43.9,.237)
 run('service',41.6,-43.9,-15.98,-44.65,.237)
 add('sign',-15.98,12.12,.305,.302,.77)
 for(const [j,[x,z]] of [[-12.31,20.05],[-9.87,15.77],[-7.55,11.28],[34.6,14.18],[38.88,-1.23],[38.88,-26.91],[15.48,-18.96]].entries())
   add('palm',x,z,.576,.576,0,j)
 // The two white gate leaves fold inward. Split the hedge in front of
 // the bar and leave a continuous line from the street to the lobby.
 for(const s of [-1,1]){
   const x=1.58*s
   add('gate',x,fraresKerb(x)-.78,1.56,.122,Math.PI/2)
   run('hedge',x,12.22,x,fraresKerb(x)-1.82,.54)
   run('hedge',x,3.8,x,6.08,.54)
   add('vine',s*2.71,2.77,.319,.342,0,s)
   add('column',s*1.78,2.77,.286,.286)
   add('column',s*8.46,2.77,.265,.265)
 }
 run('boxwood',-6.44,23.54,-2.36,23.54,1.72)
 add('bin',-3.23,5.87,.56,.47)
 add('bench',4.72,-2.41,3.63,.651)
 add('bench',-11.52,.671,2.91,.652)
 add('bar',9.29,17.92,4.21,4.21)
 add('booth',27.94,15.18,2.93,6.03,.095)
 for(const z of [11.69,18.74])add('speaker',26.53,z,.623,.651,-Math.PI/2)

 // Keep the walk to the menu clear between the front tables. Diners
 // face one another and follow the opening of the evening terrace.
 const tables=[[4.43,5.72],[8.93,4.67],[12.35,5.86],[18.54,4.55],[22.08,5.24],
   [5.06,9.42],[8.95,9.27],[12.33,9.29],[18.81,9.01],[22.44,9.59],
   [4.67,13.21],[9.12,12.86],[14.56,13.62],[18.56,13.71],[22.08,13.47],
   [4.33,17.84],[15.09,17.96],[18.25,17.76],[22.14,18.27],
   [4.77,22.53],[9.07,22.79],[15.16,22.21],[19.63,22.69],[23.41,22.83]]
 for(const [j,[x,z]] of tables.entries()){
   const p=add('table',x,z,1.681,.87,((j*7)%11-5)*.084,j)
   join('el-barko',p,p,.483,.595,18.97+j%5*.273,23.92-j%3*.171,true,j%4===0?-1:0)
 }
 for(const [x,z] of [[6.94,6.78],[20.41,5.26],[6.79,11.47],[12.76,16.13],[20.87,20.46]])
   add('parasol',x,z,.246,.246)

 for(let j=0;j<5;j++)for(const x of [22.69,38.91])if(x>30||j<3)
   add('lounger',x,-23.36+3.56*j,2.13,.834,x>30?.35:-.35,j)
 for(const x of [23.68,29.3,34.92])add('canopy',x,-29.65,4.35,3.61)
 for(const x of [11.2,21.67,31.43])add('lamp',x,25.72,.16,.16,Math.PI)
 for(const z of [-27.64,-11.87])add('lamp',13.37,z,.16,.16,Math.PI/2)

 // Mark every bay. Leave the centre and the pedestrian approach free.
 for(const j of [0,2,5,8,9,12,14]){
   const p=onFrares(fraresBays[j],3.519)
   parked.push({p:p.slice(0,2),a:Math.PI-p[2],seed:((j*40+3)%83)/83,v:0,parked:true,ocio:true})
   obstacles.push({p:footprint(p,1.88,4.29),parked:true,ocio:'car'})
 }
 function reserved(x,z){
   if(x> -353&&x< -311&&z>1034&&z<1055)return true
   if(x< -842||x> -766||z<837||z>933)return false
   const c=Math.cos(bolera[2]),s=Math.sin(bolera[2])
   const u=(x-bolera[0])*c-(z-bolera[1])*s,v=(x-bolera[0])*s+(z-bolera[1])*c
   return u>=-17&&u<=43&&v>=-46&&v<fraresKerb(u)+8.6
 }
 // The general pool mesh is built above bare earth. At this address
 // the paving is another 26 cm higher. Keep the rim above the tiles.
 const pool=map.pools?.find(p=>p[0][0]===-779.6&&p[0][1]===883.2)
 if(pool)obstacles.push({p:pool,ocio:'pool'})
 function poolFloor(ring,height){
   if(ring===pool)return height(...ring[0])+.028
 }
 return {items,guests,reserved,poolFloor,pool}
}
