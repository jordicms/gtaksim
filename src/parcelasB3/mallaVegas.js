import {gate,rods} from '../parcelasA/lindes.js'
import {piers,screen} from './perimetros.js'

// Las Vegas 1. The wire continues behind both white pillars of the
// smaller entrance. The drive is on the other side of the pool, between
// the two carports. The short gable itself closes the gap d..e.
// Follow the inner edge of the one-metre walk through X = −180.
const a=[-168.7,-226.915],b=[-241.3,-231.836],c=[-252.8,-232.615]
const d=[-253.4,-231.5],e=[-257.8,-232],f=[-258.5,-233.002],g=[-267.9,-233.6]
const rail='#d9dad9',stone='#ead6bd',edge='#aa907c',white='#fbfaf3'
const fence={plot:1156,wall:[.583,.18,stone,'laja',edge],top:[1.025,'simple',rail,1.409],
 stiles:[2.243,rail,.043],pierFinish:'laja',noRim:true}
const mesh=(l,r)=>[.783,1.034,1.329,1.573].map(h=>[l,r,h,.021,rail,.069,.023])
const lamp=u=>[u,.453,1.961,stone,edge,'farol']
const lawn=(l,r,d,m)=>['#8da65f',[l,.2],[r,.2],[r,d],[l,m??d]]
const shade=(u,d,h=4.582,w=.843)=>[u,d,h,'poda',w]
const lower={wall:[1.65,.134,'#e3cfaa'],top:[.397,'calado','#f4e3ba',.98]}
export const mallaVegas=[
 {id:'vegas-piscina',source:'34ds',a,b,...fence,reserve:7.442,
   entries:[gate(34.56,1.936,1.869,white,'lisa',.256,
     {pull:[.878,'#686459'],pad:[6.725,'#c7bfad']})],
   piers:[lamp(33.365),lamp(35.752)],
   beams:[[34.531,1.089,1.789,.049,.213,.043,'#c5c6c2'],
     ...[34.017,35.062].map(x=>[x,.042,.909,1.818,.21,.062,'#c5c6c2'])],
   bands:[...mesh(0,33.261),...mesh(35.928,72.719)],
   numbers:[[33.36,1.567,'1',.144,'#503c30']],
   ...screen([[.041,33.094],[36.01,49.459,1.72],[49.45,72.746,1.637]],1.644,.587,.212,.244),
   trees:[shade(18.702,4.582,5.113,1.128),shade(25.537,3.669,4.872,1.084),shade(30.994,3.393),
     shade(36.988,3.798,5.129,1.086),shade(44.267,4.591,5.346,1.184),shade(52.929,2.619,4.691),
     shade(57.816,6.137,4.536),shade(63.573,17.425),shade(68.214,17.605),shade(72.834,17.712)],
   fronds:[[12.772,4.52,5.634,1.201],[20.488,6.268,3.876,.782],[28.072,2.614,2.116,.561]],
   specimens:[[38.878,6.797,2.442,'yuca',1.092],[50.017,6.922,2.14,'poda',1.237]],
   beds:[['#c4b29e',[6.21,6.693],[57.976,7.598],[57.976,23.157],[6.21,23.783]],
     ['#b2aba2',[.333,21.962],[75.363,21.962],[75.363,29.872],[.333,29.872]],
     lawn(.181,26.103,9.474,6.593),lawn(27.636,33.576,6.62),lawn(35.544,41.377,5.554),
     lawn(43.16,53.617,8.209),lawn(54.746,59.115,16.319,12.436),
     ['#ccc0ab',[25.663,5.217],[42.917,5.217],[42.917,6.867],[25.663,6.867]],
     ['#c5b8a4',[40.741,6.811],[42.827,6.811],[42.827,12.49],[40.741,12.49]],
     ['#c5b8a4',[25.815,6.812],[27.929,6.812],[27.929,12.338],[25.815,12.338]]]},
 {id:'vegas-vaso',source:'34dw',a:b,b:c,...fence,bands:mesh(0,11.488),reserve:2.328,...screen([[0,11.511]],1.62,.592,.215,.226),
   trees:[shade(4.427,17.666),shade(8.816,17.655),shade(9.973,14.555,3.978,.801)]},
 {id:'vegas-servicio',source:'34dx',a:c,b:d,...fence},
 {id:'vegas-espejo',source:'34ea',a:e,b:f,...fence,wall:[.128,.134,stone],top:[1.573,'cuadricula',rail]},
 {id:'vegas-cochera',source:'34ea',a:f,b:g,...fence,reserve:9.125,bands:mesh(4.015,9.403),
   entries:[rods(1.953,3.339,1.529,rail,{iron:'varillas',pad:[23.167,'#b3ada3'],mid:[1.201,.094,rail]})],
   piers:piers([.219,3.843],stone,1.824,.404,edge)},
 // The 9.7 m return is already present in divider 173. Carry the
 // low wall past the open end of BU460 to that hedge, once.
 {id:'vegas-trasera',source:'34dy',plot:1156,a:g,b:[-270.5,-212.9],...lower},
 {id:'vegas-medianera',source:'34du',plot:1156,a:[-271.8,-203.2],b:[-169.3,-197.2],...lower}
]
