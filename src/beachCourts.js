import {offset,footprint} from './ratlla.js'
import {collides} from './geo.js'

// Local axes follow the wall of each business. Only the patio at 162
// and the Estoril bridge rise above the street. Both meet the pavement
// in small steps and the rendered top is also the walking height.
export function beachCourts(at,fixture,height){
 const dining=[-88.4,2449.7,.2803],orange=[48.8,2810.25,.54937]
 const tartufo=[362.64,3298.02,.54107],sara=[464.02,3459.56,.5199]
 const columbretes=at(2930.7,27.5)
 const deck=[],stairs=[]
 function platform(o,x,z,w,l,y,slope=0){
   const q=offset(o,x,z),p=footprint(q,w,l)
   const top=height(...o)+y
   deck.push({q,w,l,y,top,slope,p})
 }
 platform(dining,4.632,0,9.34,13.42,.722)
 for(const k of [-1,1]){
   for(let j=0;j<4;j++)fixture('awning',offset(dining,.59+j*2.844,k*6.58),.121,.121)
   for(const z of [-4.6,-1.617,1.617,4.6])fixture('dining',offset(dining,4.71+2.108*k,z),1.01,2.1)
 }
 // The main opening to the right of the planters and a second one
 // towards the white screen are joined by a clear cross aisle.
 for(let i=0;i<5;i++){
   for(const z of [-4.68,4.68]){
     const x=9.453+i*.329,y=.607-i*.136
     platform(dining,x,z,.342,2.79,y)
     stairs.push([x,z,y])
   }
 }
 fixture('planter',offset(dining,9.03,0),.57,6.53)
 fixture('planter',offset(dining,9.094,-6.387),.48,.53)
 fixture('planter',offset(dining,9.094,6.387),.48,.53)
 platform(orange,7.287,.157,14.64,3.636,.151,-.023)
 for(const s of [-1,1])fixture('railing',offset(orange,7.835,.157+s*1.748),13.58,.081)
 // A raised, white-framed sunshade opens onto the beach opposite Hawai.
 platform(columbretes,5.052,0,10.38,6.476,.124,-.012)
 for(const k of [-1,1]){
   for(const x of [.88,5.06,9.509])fixture('awning',offset(columbretes,x,k*3.108),.15,.151)
   for(const x of [2.41,5.25,8.096])fixture('deckchair',offset(columbretes,x,k*1.819),2.02,.91)
 }
 // A closed residential gate blocks the staircase at number 220.
 const portal=at(3278.7,-9.897)
 fixture('gate',portal,7.83,5.91)
 const panels=[]
 platform(tartufo,4.163,0,8.35,13.674,.071,-.011)
 function fence(left,right,style){
   const q=at((left+right)*.5,-6.071),l=(right-left)/Math.cos(q[2])
   fixture('rail',q,.31,l)
   panels.push({q,l,style})
 }
 for(const [a,b] of [[3256,3262],[3266,3276.1],[3281.3,3288],[3292.1,3301]])fence(a,b,'green')
 for(const [a,b] of [[3421.5,3426],[3429,3442.1],[3445,3449.2],[3453.1,3457]])fence(a,b,'iron')
 const awnings=[
   {p:tartufo,w:13.33,d:6.615,c:'#222729'},
   {p:sara,w:8.28,d:5.86,c:'#eee7d8'}
 ]
 for(const {p,w,d} of awnings)for(const k of [-1,1])fixture('awning',offset(p,d-.19,k*(w/2-.157)),.116,.116)
 for(const z of [-5,-2.36,2.36,5])fixture('dining',offset(tartufo,3.603,z),1.157,2.013)
 const pavement=(x,z)=>{
   if(z<2430||z>3313||x< -102||x>382||z>2939&&z<3284)return 0
   for(const {q,p,top,slope} of deck){
     if(Math.abs(x-q[0])>13||Math.abs(z-q[1])>13||!collides(p,x,z,0))continue
     const d=(x-q[0])*Math.cos(q[2])-(z-q[1])*Math.sin(q[2])
     return top+slope*d-height(x,z)
   }
   return 0
 }
 return {dining,tartufo,orange,sara,columbretes,portal,panels,awnings,deck,stairs,pavement}
}
