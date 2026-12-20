import {gate} from '../parcelasA/lindes.js'
import {piers,screen} from './perimetros.js'

const stone='#d2b798',tile='#bb714e',white='#fffcf5',warm='#f6eadb',steel='#5a544f'
const red=(l,r)=>[l,r,2.447,.774,tile,warm]
const shell={wall:[.777,.238,stone,'tosca',warm],pierFinish:'tosca',noRim:true}
const post=u=>[u,.555,2.394,stone,warm]
const pi=(u,w=1.09)=>gate(u,w,1.263,white,'liston',.313,{cheeks:1.425,pull:[.82,steel],pad:[9.254,'#d7c3af']})
const door=(u,w,d,h=1.447)=>gate(u,w,h,white,'liston',.222,{handle:false,sections:2,scribed:true,pad:[d,'#d3bfab']})
const strip={...shell,top:[.995,'lamasBlancas',white,1.303]}
const a=[-456,-248.3],b=[-456.7,-265.1],c=[-457.5,-273.7],d=[-459.004,-289.991],e=[-461.3,-313.7]
export const portadasJaume=[
 // Gateheads are level within each pair. A leaf sits below the tiled
 // cap while the wall, jambs and stone base continue up the slope.
 {id:'jaume-teja',plot:6253,source:'33ab',a,b,reserve:10.312,...strip,
   piers:[...piers([.212,3.588,7.535],stone,1.845,.355,warm),post(8.271),post(9.986),post(13.875),[16.587,.395,2.097,stone]],
   entries:[pi(9.127,1.067),door(11.925,3.232,9.114),door(15.243,2.155,7.336,1.968)],
   tileCaps:[red(7.931,14.235)],boxes:[[9.981,1.239,.197,.297,'#42547c',-.029,'correo'],[13.891,.616,.294,.432,warm,-.028,'caja']],
   fronds:[[4.822,3.887,4.573,.846]],trees:[[1.264,1.826,4.343,'copa',1.092]],
   ...screen([[.122,7.927]],2.223,.547,.36,.33)},
 {id:'jaume-azul',plot:6253,source:'33z',a:b,b:c,reserve:11.271,...strip,
   wall:[.733,.191,'#ece0c8',null,warm],
   piers:piers([.228,2.331,4.417,8.314],warm,1.767,.385),entries:[door(1.284,1.635,9.361,1.764)],
   vines:[[2.517,4.318,1.836,'#87a053',.557],[4.665,8.271,1.945,'#829443',.619]],
   trees:[[5.776,2.149,3.342,'copa',1.321]]},
 {id:'jaume-sola',plot:6253,source:'33aa',a:c,b:d,reserve:10.907,...strip,yard:22524,keepKerb:true,
   piers:[[.283,.451,1.743,stone],[5.756,.414,1.87,stone],post(8.337),post(9.951),post(14.381)],
   entries:[pi(9.139,.992),door(12.174,3.751,11.116)],tileCaps:[red(8.005,14.737)],
   fronds:[[4.463,4.133,7.045,.974],[6.687,2.686,6.617,.919]],
   trees:[[2.52,2.897,4.887,'copa',1.463]],...screen([[.194,5.63]],2.113,.756,.223,.614)},
 {id:'jaume-pareja',plot:6253,source:'33x',a:d,b:e,...shell,reserve:11.73,
   piers:[...piers([.353,3.613,17.274,20.441,23.609],stone,1.317,.341,warm),
    ...[5.103,6.838,10.718,14.631,16.393].map(post)],
   entries:[pi(5.971),door(8.763,3.202,10.236),door(12.651,3.241,10.859),pi(15.516,1.061)],
   tileCaps:[red(4.727,16.775)],
   boxes:[[10.715,.676,.373,.445,steel,-.016,'rejilla']],
   ...screen([[.185,4.879],[16.745,23.79]],2.73,.927,.226,.312),
   trees:[[3.684,2.091,4.468,'copa',1.159],[21.411,4.33,4.473,'copa',1.105]]}
]
