import {footprint} from './ratlla.js'
import {edgeMark} from './rowHomes.js'
import {centreFinish} from './centreFinish.js'

// Three two-bay houses and a double frontage around the same turn.
// The last array counts shutter leaves from left to right as seen from
// the road. A zero is plain render, including above the long hedge.
export const chalets=[
 [17015,3,1774647598,0,[2,2]],[17016,1,3183625940,1,[2,1]],
 [17017,3,1027489744,0,[1,2]],[17019,2,2452136334,3,[0,0,1,2]]
]
export function fraresHomes(buildings,fronts){
 for(const [bi,i,seed,entry,leaves] of chalets){
   const b=buildings[bi],faces=fronts.get(b)
   if(!b||edgeMark(b,i)!==seed||!faces?.[i]||faces[i].stores)continue
   const module={type:'frares',bays:leaves.length,leaves,entry,light:true}
   faces[i]={...faces[i],style:'portal',module,seed,house:'white',tint:centreFinish(b).body}
 }
}

// Each run is bounded by the two actual outer walls. Reuse the rounded
// recess in the plaster, vary the number of panels and the material.
export const enclosures=[
 [-352.75,-350.84,'hedge'],[-350.84,-349.42,'walnut'],[-349.42,-345.36,'brick'],
 [-345.36,-342.16,'garage'],[-342.16,-339.49,'picket'],[-339.49,-338.25,'white'],
 [-338.25,-335.19,'picket'],[-335.19,-333.85,'green'],[-333.85,-328.14,'pair'],
 [-328.14,-324.86,'leaf'],[-324.86,-319.6,'wall'],[-319.6,-318.34,'white'],
 [-318.34,-311.91,'hedge']
]
export const frontLine=x=>1036.31-(x+353)*.00795
export const brickPiers=[-334.29,-329.44,-326.07]
export const plantings=[
 [-349.17,1037.98,1.05,1.32,'tree'],[-352.09,1038.35,1.12,2.38,'bush'],
 [-336.84,1037.45,3.04,1.81,'bush'],[-329.26,1037.65,.63,.63,'lemon'],
 [-314.89,1037.68,6.14,1.72,'bush']
]
export function frontGarden(obstacles){
 const block=(p,w,d,type)=>obstacles.push({p:footprint(p,w,d),frares:type})
 for(const [a,b,type] of enclosures)block([(a+b)/2,frontLine((a+b)/2),.00795],b-a,.242,type)
 for(const [x,z,w,d,type] of plantings)block([x,z,0],w,d,type)
 for(const x of brickPiers)block([x,1039.46,0],.271,.279,'pier')
 for(const x of [-345.19,-342.39])block([x,1039.9,0],.163,.169,'pergola')
}
