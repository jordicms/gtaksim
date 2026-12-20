import {gate,posts} from '../parcelasA/lindes.js'
import {piers,screen} from './perimetros.js'

const coffee='#594238',white='#fdfcf7',ash='#494e55',stone='#dec9a7',grey='#c9c4bb'
const greyDoor=(u,w,rest)=>gate(u,w,1.866,ash,'lamasBlancas',.182,{single:true,back:'#404348',scribed:true,...rest})
const upper=[-514.3,-354.9],side=[-511.7,-317.1]
const far=[-461.3,-313.7],corner=[-464.3,-351.4]
export const lamasOceania=[
 // Orient the front against Alacant. BU 22505 supplies the back of
 // the gatehouse. The lintel and timber leaves meet the boundary.
 {id:'oceania-marron',plot:6249,source:'33az',a:upper,b:side,reserve:6.715,wall:[.574,.193,white],
   top:[1.313,'liston',coffee,1.273],stiles:[2.374,coffee,.061],noRim:true,
   piers:[[1.509,.196,1.959,coffee],[6.061,.193,1.949,coffee],[15.549,.417,2.273,white],[19.213,.406,2.27,white]],
   entries:[gate(3.836,4.228,1.931,coffee,'liston',.136,{single:true,pad:[6.51,'#c7c0b9'],back:'#4d372c'}),
     gate(17.372,3.187,2.252,coffee,'liston',.455,{cheeks:2.182,pad:[5.498,'#dddad6'],pull:[.151,white]})],
   beams:[[17.377,4.062,2.268,.252,.189,.338,white]],
   trees:[[12.125,2.072,3.778,'copa',.765],[23.185,2.786,5.742,'copa',.941],[31.298,3.511,5.688,'copa',1.117]],
   beds:[['#7c924e',[6.218,.27],[15.112,.27],[15.089,4.833],[6.236,4.838]],
     ['#83945a',[19.505,.304],[37.737,.292],[37.561,10.204],[27.428,10.224],[27.441,3.6],[19.523,3.661]]]},
 // Keep the 2024 orthophoto driveway in front of the north end.
 // The public kerb record for BU 22291 is retained independently.
 {id:'jaume-cristal',plot:6202,source:'33as',a:far,b:corner,reserve:10.866,yard:22291,keepKerb:true,
   wall:[.703,.24,stone,'tosca',grey],top:[1.199,'lamasBlancas',ash,2.128],stiles:[3.754,'#36383b',.09],noRim:true,
   pierFinish:'tosca',piers:[...piers([5.058,7.088],ash,2.069,.315),...piers([33.457,37.619],ash,2.023,.278)],
   entries:[gate(6.07,1.622,2.023,'#383d42','lisa',.259,{pad:[13.867,'#c7c0b7'],pull:[.731,grey]}),
     greyDoor(35.531,3.787,{pad:[23.513,'#cecbc5']})],
   panels:[[16.535,1.27,1.455,.182,'chapa','#48494d',-.022]],
   fronds:[[2.623,4.364,4.916,.892],[11.781,2.561,8.018,.711],[26.647,3.863,5.421,.889],[29.584,4.208,4.86,.753]],
   trees:[[.978,6.328,4.68,'copa',1.142],[8.741,4.326,4.383,'copa',.813]],
   beds:[['#8b9b58',[.224,.261],[5.074,.261],[5.078,11.741],[.209,11.723]],
     ['#8c9d61',[7.134,.275],[33.285,.275],[33.308,5.586],[7.134,5.61]]]},
 {id:'jaume-enredadera',plot:6201,source:'33w',a:corner,b:[-465.046,-360],reserve:3.251,
   wall:[.657,.23,stone,'tosca',grey],piers:posts(.197,8.398,3,.329,1.78,stone,grey),
   ...screen([[.112,8.61]],2.46,.937,.203,.425),
   trees:[[2.407,1.742,3.297,'copa',.799],[5.263,1.77,3.988,'copa',.988],[7.822,1.734,4.25,'copa',.826]]}
]
