import {pane} from '../parcelasB3/casas.js'
import {screen} from '../parcelasB3/perimetros.js'
import {rail,grill} from './casas.js'
import {jambs,walkIn} from './huecos.js'
import {bulevard} from './accesoBulevard.js'

const {x,z,slope,left,right,opening}=bulevard
const corner=u=>[x+u,z+slope*u]
const factor=Math.hypot(1,slope),entry=walkIn(right*factor,2*(opening*factor-.19))
const main=entry.u-entry.w/2
const cap='#eee6d8',wall=[.747,.224,'#bcb0a2',null,cap],grey='#716d64',tint='#acc995'
const west=corner(left),east=corner(right)
const front=screen([[.348,main-.395]],2.034,.61,.038,.719,tint)
const side=walkIn(1.861,1.49)
const sideIron='#444144'
export const jardinesBulevard=[
 // Keep the existing sign, cacti and open gates. The same centre, angle
 // and jamb width as the dedicated entrance define the clear passage.
 {id:'bulevard-colon',plot:5315,source:'41ao',a:east,b:west,wall,
   top:[.753,'cuadricula','#8b8f89',1.542],stiles:[2.194,'#5d686a',.046],
   ...front,entries:[entry],solids:[...front.solids,
     [main-.38,main,-.352,1.731],[entry.u+entry.w/2,entry.u+entry.w/2+.38,-.352,1.731]]},
 {id:'bulevard-querol',plot:5315,source:'41bm',a:west,b:[-870.8,169.6],wall,
   top:[1.241,'cuadricula','#7f8982',1.499],mesh:['brezo','#937152',.055,1.221,2],stiles:[2.454,grey,.045]},
 {id:'bulevard-peris',plot:5316,source:'41bn',a:[-815.261,180],b:east,
   wall,top:[1.265,'cuadricula','#8c958d',1.762],
   ...screen([[0,.917],[2.823,12.475]],2.184,.568,.131,.708,tint),
   entries:[side],piers:jambs(side,.261,2.313,cap),
   beams:[[side.u,2.138,2.252,.249,.191,.458,'#fbfcf4']],
   fans:[[10.17,3.54,10.041,.858],[9.6,2.19,9.411,.706]]},
 // A narrow wicket folded into the garden, never across the path.
 {id:'bulevard-hoja',plot:5316,source:'41bn',a:[-815.587,178.913],b:[-816.962,179.039],
   wall:[.272,.079,sideIron],top:[1.789,'simple',sideIron],stiles:[1.387,sideIron,.076]}
]

const offwhite='#f6f2e9',silver='#c7b9b0',iron='#383638'
const align=[-850.2,172],course=3.394
function span(slots,w,levels){
 const strip=Array.from({length:Math.round(w/.943)},(_,j)=>[(j+.5)/Math.round(w/.943),.137,levels*course-.302,.074,'#837d76'])
 return {align,storeys:[levels,levels*course],commonFloors:true,tone:offwhite,plain:true,trim:'#fffdf8',strips:[[.5,w,silver,null,1,2]],
   upper:slots.map(t=>pane(t,1.178,'media',.111,2.418)),rails:slots.map(t=>rail(t,1.26,.158,iron)),
   ledges:Array.from({length:levels},(_,j)=>[.5,w+.08,(j+1)*course-.134,.144,.147]),patches:strip}
}
const querol=span([.605],13.356,3)
export const hotelBulevard=[
 [18829,2,'-872.1,182.9/-870.8,169.6/3','41bk',{...querol,
   ground:[grill(.605,1.171,iron,1.274,2.413)],patches:[...querol.patches,[.829,.443,5.885,.277,grey],[.829,.443,9.227,.277,grey]]}],
 // The original reception, glazing and perpendicular hotel sign belong
 // to the commercial catalogue. Only replace the generic upper floors.
 [18829,3,'-870.8,169.6/-858.6,171/3','41ak',span([.185,.501,.815],12.271,3)],
 [18831,5,'-858.6,171/-850.2,172/4','41ai',span([.26,.74],8.457,4)],
 [18829,9,'-850.2,172/-838,173.4/3','41ak',span([.163,.474,.798],12.274,3)]
]
