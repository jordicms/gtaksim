import {gate,hedge} from '../parcelasA/lindes.js'
import {piers,screen} from './perimetros.js'

// One portal on each drive. Nos. 4 and 2 have adjacent but separate
// metal leaves on opposite sides of the broad white service pier.
const a=[-239.7,-238.2],b=[-216,-237],c=[-204.5,-236.5],d=[-195.6,-235.9]
const e=[-185.4,-235.3],f=[-176.1,-234.8]
const white='#fbfaf3',black='#3e3a39',steel='#686965',green='#4f6245'
const edge=yard=>({yard,keepKerb:true,reserve:6.113,wall:[.24,.185,white],top:[1.211,'simple',black,1.798]})
const leaf=(u,w,depth,c=black)=>gate(u,w,1.482,c,'nervios',.116,
  {crest:['puntas',c,.173],pad:[depth,'#beae98'],sections:2})
const bed=(s,t,d=6.911)=>['#8d9f59',[s,.57],[t,.57],[t,d],[s,d]]
export const hojasVegas=[
 {id:'vegas-diez',plot:1296,source:'34dd',a,b,reserve:9.537,
   wall:[.934,.231,'#ceb593','mamposteria',white],top:[.841,'lamasBlancas',white,1.796],
   piers:piers([2.748,6.813],white,1.795,.29),entries:[leaf(4.761,3.682,7.987,steel)],
   specimens:[[2.552,7.425,1.567,'candelabro',.462],[11.672,4.669,4.641,'olivo',2.341],[8.614,5.723,2.594,'huevo',.857]],
   trees:[[1.382,2.723,4.766,'copa',1.398],[17.774,3.231,5.389,'copa',1.539]],beds:[bed(6.973,14.163,7.975),bed(16.177,22.731,8.489)]},
 {id:'vegas-ocho',plot:1295,source:'34dg',a:b,b:c,...edge(983),mesh:['brezo','#516c55',.232,1.292],
   piers:piers([1.711,5.69],white,1.218,.329),entries:[leaf(3.71,3.611,7.466)],
   ...screen([[0,1.54,1.622],[8.561,11.507,1.872]],2.073,.507,.233,.186),
   trees:[[1.102,2.083,4.217,'copa',1.335]],fronds:[[8.516,4.78,1.997,.607]],
   beds:[bed(.427,3.019),bed(6.124,11.376)],numbers:[[5.691,.919,'8',.179,black]]},
 {id:'vegas-seis',plot:1294,source:'34di',a:c,b:d,...edge(981),
   piers:piers([5.677,8.794],white,1.303,.27),entries:[leaf(7.221,2.801,4.677)],
   ...screen([[0,5.532]],1.929,.693,.221,.113),beds:[bed(.332,5.627),bed(5.861,8.376)],
   trees:[[3.26,3.758,5.465,'copa',1.464]]},
 {id:'vegas-cuatro',plot:1293,source:'34dl',a:d,b:e,...edge(980),
   piers:piers([6.715,9.941],white,1.524,.347),entries:[gate(8.316,2.831,1.559,'#845947','liston',.16,{pad:[12.361,'#d7cdbd']})],
   ...screen([[0,6.525]],1.894,.606,.211,.085),beds:[bed(.704,6.318)],trees:[[3.426,2.816,5.271,'copa',1.424]]},
 {id:'vegas-dos',plot:1292,source:'34dn',a:e,b:f,...edge(977),
   piers:piers([.278,3.184],white,1.632,.429),
   entries:[gate(1.746,2.433,1.617,black,'nervios',.163,{pad:[5.953,'#d2c2a8']})],
   boxes:[[.146,.527,.632,.335,'#a7a49f',-.057,'chapa']],
   ...screen([[3.413,5.455,2.337],[5.455,9.318,2.758]],2.641,.733,.072,.135),
   specimens:[[5.074,3.26,4.297,'olivo',1.766]]},
 hedge('vegas-entre-pareja',1295,'34dg',c,[-204.1,-243.8],1.846,.497),
 hedge('vegas-entre-seis',1293,'34di',d,[-193.9,-258.5],1.812,.539),
 hedge('vegas-entre-puertas',1293,'34dn',e,[-184.9,-241.5],1.871,.412)
]
