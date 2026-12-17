import {footprint} from './ratlla.js'
import {diners} from './diners.js'
import {kartLocal,kartPoint,tyreRuns} from './kartTrack.js'

// All three landings and both flights have a single source of heights.
// The approach is level with the parking lot. Step 6 turns towards the
// east. Step 20 leads across the small chequered roof to the grandstand.
export const deckHeight=3.526,stepHeight=deckHeight/20
export const steps=[
 ...Array.from({length:6},(_,i)=>[14.75,4.192-(i+.5)*.312,2.12,.312,i+1]),
 ...Array.from({length:14},(_,i)=>[15.81+(i+.5)*.324,1.21,.324,2.22,i+7])
]
export const landings=[
 [13.69,15.81,.1,2.32,6],[20.346,27.7,.1,2.32,20],[24.46,27.7,-1.62,.1,20],
 [24.46,37.31,-14.92,-1.62,20],[0,29,-17.35,-12.84,20]
]
export const kartKerb=x=>x<=25.1?18.2-(x-25.1)*.0253:x<=63.1?18.2+(x-25.1)*.3237:30.5+(x-63.1)*.2925
export const kartBays=[
 ...Array.from({length:14},(_,i)=>{const u=-90.4+i*4.86;return kartPoint(u,kartKerb(u)-4.62,1.024)}),
 ...Array.from({length:19},(_,i)=>{const u=43.2+i*4.02;return kartPoint(u,kartKerb(u)-5.49,.46)})
]
function pavement(x,z){
 if(x< -1244||x> -1204||z<802||z>826)return 0
 const [u,v]=kartLocal(x,z)
 if(v>2.32&&v<4.192&&u>=13.69&&u<=15.81)return stepHeight*Math.ceil((4.192-v)/.312)
 if(v>=.1&&v<=2.32&&u>15.81&&u<20.346)return stepHeight*(6+Math.ceil((u-15.81)/.324))
 for(const [x0,x1,z0,z1,n] of landings)if(u>=x0&&u<=x1&&v>=z0&&v<=z1)return n*stepHeight
 return 0
}


// The circuit is set among fallow plots, scattered olive trees and the
// cloverleaf of the N-340. Land cover also drives the near/far tree pair
// in the streaming renderer, so the rows remain visible from a plane.
const fieldEdges=[
 ['patio',[-119,11],[-147,-47],[-103,-50],[-94,-14],[-95,12]],
 ['grassland',[-122,10],[-152,-47],[-149,-51],[-139,-48],[-112,7]],
 ['grassland',[-92,-55],[-119,-117],[-70,-117],[-55,-57]],
 ['scrub',[-55,-56],[-70,-117],[-20,-119],[-14,-56]],
 ['orchard',[-12,-56],[-18,-119],[20,-120],[26,-57]],
 ['scrub',[28,-58],[24,-118],[46,-88],[65,-70],[83,-60]],
 ['garden',[57,-115],[89,-159],[118,-124],[105,-98],[85,-94],[68,-102]],
 ['park',[60,-94],[94,-74],[119,-58],[131,-41],[108,-57],[72,-71]],
 ['grassland',[108,-51],[138,-25],[143,4],[132,35],[118,24],[129,-12]],
 ['scrub',[-113,27],[-77,26],[-70,78],[-103,86]],
 ['farmland',[-75,26],[-36,25],[-31,78],[-67,77]],
 ['grassland',[-32,24],[1,24],[6,70],[-28,77]],
 ['grass',[4,24],[27,23],[50,32],[50,74],[11,69]],
 ['orchard',[0,82],[52,80],[50,124],[4,125]],
 ['farmland',[-67,83],[-3,80],[1,127],[-62,130]],
 ['grassland',[-115,92],[-71,83],[-67,129],[-104,125]],
 ['scrub',[-77,135],[-15,131],[9,151],[-36,179]],
 ['farmland',[6,132],[55,129],[48,171],[19,177]]
]
export const paddockFields=fieldEdges.map(([kind,...points])=>[kind,points.map(([x,z])=>kartPoint(x,z).slice(0,2))])

export function kartPlan(map,obstacles,parked){
 if(!map.roads?.some(r=>r.id===26183195))return
 const items=[],{guests,join}=diners()
 function add(type,x,z,w,d,a=0,j=0){
   const p=kartPoint(x,z,a)
   items.push({type,p,w,d,j})
   obstacles.push({p:footprint(p,w,d),kart:type})
   return p
 }
 function run(type,x1,z1,x2,z2,d,j=0){
   add(type,(x1+x2)/2,(z1+z2)/2,Math.hypot(x2-x1,z2-z1),d,Math.atan2(z1-z2,x2-x1),j)
 }
 // Walled stairs open onto a rooftop. Keep both long flights solid
 // along their sides, leaving all three corners and the top walk clear.
 run('cheek',13.69,4.2,13.69,.06,.22,1)
 run('cheek',15.81,4.2,15.81,2.32,.22,-1)
 run('cheek',15.81,2.32,20.346,2.32,.22,2)
 run('walk',13.69,.1,24.46,.1,.132)
 run('walk',20.346,2.32,27.7,2.32,.19,1)
 run('walk',27.7,2.32,27.7,-1.62,.19,1)
 run('walk',24.46,.1,24.46,-1.62,.19)
 run('walk',27.7,-1.62,37.31,-1.62,.197,1)
 run('walk',37.31,-1.62,37.31,-14.92,.197,1)
 run('walk',37.31,-14.92,29,-14.92,.197,1)
 run('walk',29,-14.92,29,-17.35,.197,1)
 run('lookout',29,-17.35,0,-17.35,.157)
 run('walk',0,-17.35,0,-12.84,.197,1)
 run('walk',.01,-12.84,24.46,-12.84,.125)
 run('walk',24.46,-12.84,24.46,-1.62,.174)
 for(const [j,x] of [1.73,5.51,9.19,13.12,16.9,20.63].entries()){
   const p=add('seat',x,-15.99,1.86,.832,0,j)
   join('benikarts',p,p,deckHeight+.469,.649,11.86+j*.089,14.64-j*.113,true)
   join('benikarts',p,p,deckHeight+.469,.649,17.35+j*.182,21.82-j*.09,true,j===3?-1:0)
 }
 add('toy',23.24,-13.327,1.61,.91)
 for(const [j,x] of [10.1,20.27].entries())add('palm',x,5.2,1.7,1.7,0,j)
 add('olive',19.48,12.41,1.14,1.14)
 for(const x of [.21,1.94])add('bin',x,5.68,1.536,.876)
 for(const x of [30.74,34.87])for(const z of [.23,3.76]){
   const p=add('patio',x,z,1.718,.81,.11)
   join('benikarts',p,p,.47,.588,11.68,14.33,true,x<33?1:0)
 }
 add('kiosk',41.47,-2.14,3.42,3.01)
 run('gate',27.67,5.32,36.64,5.32,.114)
 run('grid',36.64,5.32,45.46,5.32,.123)
 run('grid',45.46,5.32,45.46,-18.48,.133)
 run('grid',45.46,-18.48,42.43,-22.2,.133)
 run('grid',42.43,-22.2,38.44,-22.32,.133)
 run('grid',27.67,5.32,27.67,2.32,.111)
 run('gates',-1.11,4.26,-1.11,-9.41,.122)
 run('grid',-1.11,4.26,1.115,4.26,.146)
 run('grid',-1.11,-9.41,-5.7,-9.41,.146)
 run('grid',-5.7,-9.41,-5.7,8.17,.146)
 // Appear as a single tilted row from the road. The western spaces
 // are shallower at the outermost turn, hence the steeper angle.
 run('grid',-105.44,13.31,-44.12,13.31,.124)
 run('grid',-44.12,13.31,-5.7,8.17,.124)
 run('grid',45.46,5.32,45.46,15.36,.135)
 run('grid',45.46,15.36,61.86,21.88,.158)
 run('grid',61.86,21.88,96.81,30.01,.158)
 run('grid',96.81,30.01,122.34,37.81,.158)
 for(const [j,[x,z]] of [[-82,13.46],[-60.91,13.65],[-38.8,12.79],[-27.9,11.44],[-15,9.95],[26.9,5.63],[31.83,5.8],[36.67,5.84],[41.32,5.78],
   [45.86,8.62],[46.03,13.18],[56.14,20.06]].entries())add('mulberry',x,z,.42,.42,0,j)
 for(const [x,z] of [[-92,12.93],[-52,13.51],[-10,9.12],[45.42,14.73],[76.1,25.38],[115,35.65]])add('lamp',x,z,.185,.185)
 for(const j of [0,2,3,7,9,13,14,16,19,21,22,25,29,32]){
   const p=kartBays[j]
   parked.push({p:p.slice(0,2),a:Math.PI-p[2],seed:((j*47+7)%91)/91,v:0,parked:true,kart:true})
   obstacles.push({p:footprint(p,1.88,4.29),parked:true,kart:'car'})
 }
 // Keep the covered pit lane independent from the public stairs.
 for(const side of [-1,1])run('pit',6.47,-21.24+1.07*side,37.54,-21.24+1.07*side,1.31,side)
 add('booth',1.64,-20.56,6.87,4.25)
 for(const [j,[x,z]] of [[-75.98,-37.22],[-50.11,2.42],[-12.36,-33.16],[33.05,-39.75],[61.12,7.36],[101.36,-35.28],[105.52,16.23]].entries())
   add('lights',x,z,.95,.95,0,j)
 add('board',-5.31,-19.35,.62,.62,-.896)
 const barriers=tyreRuns()
 for(const {pts} of barriers){
   for(let i=0;i<pts.length;i+=3){
     const [a,b]=pts[i],[x,z]=pts[Math.min(pts.length-1,i+2)]
     const p=[(x+a)*.5,(z+b)*.5,Math.atan2(b-z,x-a)]
     obstacles.push({p:footprint(p,.602+Math.hypot(x-a,z-b),.601),kart:'tyres'})
   }
 }
 const yard=map.yards?.find(([k,p])=>k==='patio'&&p[0][0]===-1359.3&&p[0][1]===837.8)?.[1]
 function reserved(x,z){
   if(x< -1399||x> -1097||z<759||z>880)return false
   const [u,v]=kartLocal(x,z)
   return u>=-144&&u<=139&&v>=-56.5&&v<kartKerb(u)-1.2
 }
 return {items,guests,reserved,pavement,yard,barriers,fields:paddockFields}
}
