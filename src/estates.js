import {offset,footprint} from './ratlla.js'
import {collides} from './geo.js'

// The two longest frontages have a single gate. Their concrete screens
// stop at both sides of that opening. The balustrade and the railing
// farther south (250 and 258) are already part of the Bassot frontage.
export const betweenRocas=t=>t>=3085&&t<=3131
export const betweenVistamar=t=>t>=3310.75&&t<=3360.75
const lots=[
 [206,3084.5,3131.5,3106.5,20.8],
 [226,3310.75,3360.75,3336.6,24.5],
 [250,3499.1,3540,3506,22.64],
 [258,3540,3600.2,3589,24.35]
]

export function towerGardens(at,fixture){
 const courts=[]
 for(const [number,left,right,gate,end] of lots){
   const door=at(gate,-6.11),depth=end-6.28,half=number===226?2.54:1.885
   const walk=offset(door,-depth/2,0),palms=[],lamps=[],sides=[],shrubs=[]
   const panels=number===206||number===226
   const x=number===226?1.67:1.13
   const trees={
     206:[[3088,-12.7,6.6],[3110.5,-13,7.8],[3127.7,-9.6,6.9]],
     226:[[3313.8,-13.6,7.7],[3325.5,-15.27,8.4],[3342.18,-15.43,6.8],[3359,-10.61,8.55]],
     250:[[3502.6,-14,7.6],[3511.7,-9.22,7.8],[3525,-12,8.6],[3535,-11.99,9.3]],
     258:[[3543.3,-9.4,6.61],[3566.7,-16,8.3],[3577.8,-9.4,6.4],[3594.8,-13.1,7.6]]
   }[number]
   for(const [t,d,h] of trees){
     const q=at(t,d)
     fixture('palm',q,.56,.56)
     palms.push([q,h])
   }
   for(const k of [-1,1]){
     const edge=k<0?left:right
     const gap=gate+half*k*Math.cos(door[2]),middle=(edge+gap)*.5
     const origin=at(middle,-6.091),w=Math.abs(edge-gap)/Math.cos(origin[2])
     if(panels)fixture('screen',origin,number===226?1.18:.347,w)
     const lamp=offset(door,panels?-.12:-2.42,(half+.225)*k)
     fixture('garden',lamp,panels?.56:.178,panels?.59:.178)
     if(panels)fixture('grille',offset(door,-1.405,k*(half-.47)),1.28,.116)
     lamps.push(lamp)
     sides.push({origin,w,edge:k})
     const spacing=number===206?2.116:2.667
     for(let i=0;i<Math.floor((depth-1.6)/spacing);i++){
       const q=offset(door,-1.62-spacing*i,k*(half+x))
       fixture('topiary',q,1.05,1.086)
       shrubs.push(q)
     }
   }
   const paving=footprint(walk,depth+.26,half*1.94)
   courts.push({number,left,right,door,walk,paving,depth,half,panels,sides,lamps,palms,shrubs})
 }
 const contains=(t,d)=>d< -5.84&&d> -26&&lots.some(a=>t>a[1]&&t<a[2])
 const pathAt=(x,z)=>z>3080&&z<3623&&x>194&&x<582&&courts.some(g=>Math.abs(g.walk[1]-z)<13&&collides(g.paving,x,z,0))
 return {courts,contains,pathAt}
}
