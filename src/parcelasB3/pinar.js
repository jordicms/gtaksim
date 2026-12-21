import {gate,hedge} from '../parcelasA/lindes.js'

// Around CP6191 there is mesh on the edge of the field and a hedge
// *around* the pool. The diagonal in CP cuts through that single garden.
const stone='#e9e1d3',wire='#796552',vine='#dd7656',milk='#f7f2e8'
const net={wall:[.304,.159,stone,'viejo'],top:[1.417,'tenis',wire,1.655],noRim:true,stiles:[2.683,wire,.045]}
const corner=[[-805.3,-260],[-801.4,-260],[-801.3,-262],[-800.7,-263.1],[-799.4,-264.3],[-798.8,-264.6],[-796.8,-264.9]]
const fence={wall:[.17,.126,'#aca089'],top:[1.592,'tenis','#72624e'],stiles:[2.375,wire,.049],noRim:true,
 plainHedge:true,rooted:true}
const wall=[2.19,.234,milk,'viejo']
const pool=[[-785,-227.5],[-779.6,-230.1],[-760.9,-232],[-753.8,-230.8],[-749.7,-226.3],
 [-748.6,-219.6],[-751.8,-214.2],[-754.8,-209.6],[-751.9,-198.8],[-749.8,-192.8]]
const place='clot-jardin'
export const pinar=[
 {id:'clot-malla',plot:6191,source:'31m',a:[-732.6,-261.1],b:[-796.8,-264.9],...net,
   reserve:25.743,trees:[[7.67,23.91,6.884,'orchard',1.281],[15.782,12.531,6.866,'orchard',1.192],
    [43.842,16.371,6.132,'orchard',1.409],[45.86,21.113,4.913,'orchard',1.179]]},
 ...corner.slice(1).map((a,i)=>({id:'clot-curva-'+i,plot:6191,source:'31ab',a,b:corner[i],...net})),
 {id:'clot-parra',frontage:[22475,0],plot:6191,source:'31l',a:corner[0],b:[-802.5,-225.8],...fence,reserve:11.411,
   vine:[[.24,5.63,.02,.51,5],[5.526,13.725,.147,1.311,10],[13.62,19.112,.084,1.56,14],[19.1,34.232,.105,1.686,19]],
   clipped:[[.142,3.713,.139,.574,.35,-.223,vine],[4.72,7.553,.192,.924,.44,-.16,vine],
    [6.122,12.638,.12,1.327,.51,-.092,vine],[12.573,17.731,.089,1.585,.546,-.18,'#fd916b'],
    [17.71,30.212,.096,1.76,.592,-.076,vine],[30.178,34.234,.09,1.616,.493,-.118,'#bb5d49']],
   trees:[[15.634,9.461,6.418,'orchard',1.254],[25.77,6.232,5.877,'orchard',1.367],
     [26.918,11.771,6.122,'orchard',.976]]},
 {id:'clot-enredadera',plot:6235,source:'31k',a:[-802.5,-225.8],b:[-801.66,-215.33],...fence,reserve:6.11,
   vine:[[0,10.433,.064,1.678,19]],
   clipped:[[0,6.656,.134,1.694,.428,-.1,vine],[6.62,10.492,.143,1.492,.38,-.1,'#eb6958']],
   trees:[[6.107,3.366,5.671,'orchard',1.224]]},
 {id:'clot-encalado',plot:6235,source:'31y',a:[-801.66,-215.33],b:[-800.5,-197.9],wall,reserve:9.33,
   vine:[[3.365,8.783,.092,.218,4]],
   plainHedge:true,clipped:[[3.193,8.79,.019,.283,.133,-.142,'#cc805f'],[11.57,12.058,.01,1.917,.198,.164,'#d08763']],
   trees:[[7.821,9.893,6.945,'orchard',1.274],[11.238,6.46,6.913,'orchard',1.149],
    [16.77,12.113,8.139,'pine',1.043]],
   beds:[['#c8bdad',[.07,.31],[16.91,.37],[16.724,3.271],[8.276,4.118],[4.657,11.221],[.299,11.243]]]},
 {id:'clot-vuelta',plot:6235,source:'31z',a:[-800.5,-197.9],b:[-798.2,-192.9],wall,
   trees:[[2.641,9.889,7.38,'orchard',1.174]]},
 // Left of the two dark gates of A3. This entrance has its own pair
 // of shorter red leaves, set back from the corner by just over 2 m.
 {id:'clot-granate',plot:6235,source:'31aa',a:[-798.2,-192.9],b:[-793.8,-183.6],wall:[.694,.233,milk,'viejo'],
   top:[1.026,'simple','#703e3b'],reserve:5.174,piers:[[.129,.251,2.18,milk],[10.082,.316,1.966,milk]],
   entries:[gate(5.491,3.697,1.663,'#803f3d','liston',2.296,{strut:'#693633',sections:2,pad:[6.38,'#bfb7aa'],
     returns:['simple','#693835',.119,1.624],apron:[.335,'#693634']})],
   trees:[[2.233,4.823,4.854,'orchard',1.052],[8.864,6.43,6.306,'cypress',.831]]},
 ...pool.slice(1).map((a,i)=>hedge(place+'-'+i,6191,'31m',pool[i],a,i<3?1.947:2.182,.839)),
 {id:'clot-fondo',plot:6191,source:'31m',a:[-723.3,-197.9],b:[-732.6,-261.1],...net,reserve:3.093,
   trees:[[3.774,3.982,6.107,'orchard',1.23],
    [24.111,15.28,5.371,'orchard',1.174]]}
]
