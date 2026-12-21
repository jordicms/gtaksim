import {pane,blank} from '../parcelasB3/casas.js'
import {house,iron,door} from './casas.js'

// Peris 24. BU 19614 contains both folded window strips. The narrower
// BU 19612 is the stair with the two horizontal lights. Its extra height
// belongs to a blind roof enclosure, not another storey of flats.
const datum=[-824.211,65.064],floors=[3,10.392],step=3.464
const cream='#f7e9cb',white='#faf8f3',honey='#ebdfcf',grey='#b4b1a9'
const brick={tone:'#ba845a',trim:'#996444',finish:'ladrillo',cap:['ático',0,.576,'#986447']}
const glass=(w,small=false)=>({tone:honey,trim:white,cap:['barras',0,.53,'#797575'],
 upper:[pane(.5,w,'vidrio',1.148,2.739,'#949aa4')],
 overlays:[1,2].flatMap(n=>[[.5,w,step*n+1.52,.044,'#dddfe3',null,.081],
   [.5,w,step*n+(n===1?1.963:2.245),n===1?.774:.492,'#c7c8c4','persiana',.085]]),
 ledges:[1,2].flatMap(n=>[[.5,w,step*n+2.724,.097,.113,'#ded1c1'],
   [.5,w,step*n+.291,.062,.091,'#e6d9cd']]),
 patches:small?[]:[[.5,w,3.575,.21,'#d7c8b9'],[.5,w,6.988,.201,'#dbcec2']]})
const shared={continuation:true,ground:[],upper:[]}
const party={...blank('#dfa880'),patches:[[.5,8.514,3.91,6.479,'#ebab89','ladrillo'],
 [.5,8.514,6.898,.171,'#dcc4a7'],[.5,8.514,9.996,.149,'#ddc9aa']]}
const plinth=['#e0cba9',.816,'travertino']
const bayWall={tone:cream,trim:cream,
 ground:[pane(.531,2.31,'carbon',.06,2.553,'#aba295',iron)],
 recesses:[[0,.271,'#c5b69d']],dado:plinth,
 bays:[[0,.015,{cap:['ático',0,.531,cream]}],[.201,.048,glass(1.222,true),.966],
   [.39,1.072,brick],[.556,.989,glass(1.911)]]}
const stairLight=t=>pane(t,1.053,'vidrio',.374,1.049,'#687888')
const stairs={tone:cream,trim:cream,
 ground:[pane(.467,1.121,'carbon',.06,2.433,'#9b907d',iron)],dado:plinth,
 recesses:[[0,.465,'#c7b497']],
 bays:[[0,1.112,brick],[.373,.017,{upper:[stairLight(.431)]}]],
 ledges:[[.5,2.494,10.391,1.199,-.026,cream,-5.356],[.5,2.551,11.562,.191,.103,cream,-5.406]]}
const roller={tone:white,dado:['#bc5143',.899],
 ground:[door(.461,2.741,'#f1f0eb','chapaVertical',2.569)],recesses:[[0,.318,'#ddd4ce']],
 patches:[[.461,2.741,2.61,.327,'#504741','lamas']],
 ledges:[[.461,2.891,2.938,.091,.224,'#e0ded6']]}

export const miradorPeris=[
 [19614,11,'-824.3,63.8/-823.9,68.2/3','41fw',house([16,0,-843.2,67,5,-836.2,63.5],cream,floors,datum,bayWall)],
 [19614,10,'-830.1,63.4/-824.3,63.8/3','41fy',shared],
 [19614,12,'-823.9,68.2/-832.4,67.7/3','41fz',party],
 [19612,2,'-824.5,61.3/-824.3,63.8/4','41ga',house([5,4,-824.9,63.7],cream,floors,datum,stairs)],
 [19612,3,'-824.3,63.8/-824.9,63.7/4','41fy',shared],
 [19612,4,'-824.9,63.7/-830.1,63.4/4','41fy',shared],
 [19613,0,'-842.7,63.1/-842.6,61.3/1','F5503',house([6,3,-839.2,60],cream,[1,3.535],[-842.5,62.12])],
 [19611,0,'-833.3,60.3/-833.4,63.6/1','F5503',house([5,2,-836.2,63.5],cream,[1,3.527],[-833.32,61.182])],
 [19615,0,'-843.6,70.6/-843.2,67/2','F5504',house([4,2,-839.7,67.2],white,[2,6.821],[-841.661,69.177])],
 [19610,5,'-824.9,56.4/-824.5,61.3/1','41ga',house([14,9,-833.3,60.3,0,-842.5,59.7],white,[1,4.52],[-824.624,58.8],roller)]
]
