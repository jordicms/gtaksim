import {gate} from '../parcelasA/lindes.js'
import {piers,screen} from './perimetros.js'

// No panorama in the bend. The CP survey and the orthophoto put
// the two parked cars OUTSIDE these boundaries. The dark leaf at
// F1153 is visible. Other paths off this court are estimates.
const white='#fbfaf3',cream='#ecdcc6',brown='#654334'
const a=[-292.8,-213.8],b=[-289.8,-215.1],c=[-285.2,-203.1]
const d=[-296,-199],e=[-296.7,-200.5],f=[-299.2,-206.6],g=[-309.1,-202.6],h=[-311.7,-182.7]
const wall={wall:[1.526,.189,white,null,cream]}
const wicket=u=>gate(u,1.121,1.656,white,'nervios',.116,{handle:true})
export const ramalEscoin=[
 {id:'escoin-azul-giro',plot:1154,source:'F1154',a,b,...wall},
 {id:'escoin-azul-patio',plot:1154,source:'F1154',a:b,b:c,...wall,
   entries:[wicket(5.627)],piers:piers([4.893,6.35],white,1.764,.291)},
 // The shed BU438 itself closes the first three metres of the yard.
 {id:'escoin-patio-seto',plot:1153,source:'F1153',a:[-288,-202.1],b:d,wall:[.858,.226,white],
   clayCaps:[[1.995,8.558,.856,.311,'#e1a880',cream]],
   piers:piers([.577,1.997],white,1.688,.29),
   entries:[gate(1.284,1.086,1.61,brown,'simple',.123,{back:'#453e39',pad:[2.167,'#dbc5ab']})],
   ...screen([[2.138,8.565]],1.845,.551,.212,.611)},
 {id:'escoin-fondo-patio',plot:1152,source:'F1152',a:e,b:f,...wall,entries:[wicket(2.626)],
   piers:piers([1.912,3.349],white,1.754,.279)},
 {id:'escoin-patio-interior',plot:1152,source:'F1152',a:f,b:g,...wall},
 {id:'escoin-patio-piscina',plot:1152,source:'F1152',a:g,b:h,...wall},
 {id:'escoin-palilleria-fin',plot:1151,source:'F1151',a:h,b:[-312.117,-180],wall:[.637,.177,white,null,cream],
   piers:piers([.158],white,1.928,.311,cream),slats:[[.224,2.733,.713,1.09,16,white,.104,.096]],
   bands:[[.01,2.73,1.741,.074,white,.012,.096]]}
]
