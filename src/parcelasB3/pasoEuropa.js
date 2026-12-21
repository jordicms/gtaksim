import {gate,posts,runs} from '../parcelasA/lindes.js'
import {piers,screen} from './perimetros.js'

// At the end of the short spur the two white gates belong to
// DIFFERENT properties. Keep the 5.4 m mouth free all the way to
// their boundary. No apron on the common ground in front of them.
const white='#fbfaf3',stone='#cbbaa2',black='#413d39',silver='#a7a5a2',rose='#cb9975'
const cap='#ecbb95',tan='#c9ac8a',steel='#5b534b',grey='#e4ded2'
const a=[-234.7,-301.3],b=[-213.7,-300],c=[-215,-279.9],d=[-211.7,-279.6]
const e=[-209.6,-279.4],f=[-208.1,-300.1],g=[-185,-298.3]
const north=[-174.934,-297.439]
const boundary={wall:[.313,.192,stone,'tosca'],pierFinish:'tosca'}
const strip={wall:[.967,.21,tan,'mamposteria',cap],plinth:[.227,rose],pierFinish:'tosca'}
const crosses={...strip,top:[.569,'cruces',white,.702],noRim:true}
const block={wall:[1.682,.245,tan,'mamposteria',cap],pierFinish:'tosca',plinth:[.227,rose]}
const lamp=u=>[u,.432,1.657,stone,cap,'farol']
const lawn=(l,r,T)=>['#94ac5a',[l,1.324],[r,1.324],[r,T],[l,T]]
export const pasoEuropa=[
 {id:'europa-punta',plot:1284,source:'34cp',a:b,b:a,...boundary,reserve:3.119,
    piers:piers([6.443,7.919],stone,1.237,.357,stone),
    entries:[gate(7.184,1.039,1.249,black,'simple',.184,{apron:[.334,black],peak:.344,pad:[8.692,'#d6b690']})],
    ...screen([[0,6.204],[8.045,21.021]],1.971,.767,.017,.142)},
 {id:'europa-ramal-palma',plot:1284,source:'34cq',a:c,b,...boundary,reserve:7.226,
    piers:piers([10.913,14.347],stone,1.53,.39,stone),
    entries:[gate(12.632,2.973,1.365,silver,'simple',.192,{sections:2,apron:[.379,silver],peak:.359,pad:[9.466,'#c7a687']})],
    ...screen([[0,10.719,2.046],[14.548,20.128]],1.976,.731,0,.112),
    beds:[lawn(7.026,10.72,7.503),lawn(14.448,19.086,7.311)],fronds:[[10.031,2.81,8.782,1.383],
      [16.828,2.866,5.276,1.732,'cut'],[18.127,5.042,5.159,1.627,'cut']],
    specimens:[[9.541,4.822,3.535,'yuca',1.18]]},
 {id:'ramal-patio',plot:1285,source:'34cr',a:d,b:c,reserve:3.94,wall:[2.118,.182,white],
    entries:[gate(1.661,2.863,1.964,white,'lisa',.146,{sections:2,pad:[7.816,'#c7baae']})],
    beds:[['#bab0a6',[.112,1.057],[11.52,1.057],[11.291,14.534],[.142,14.684]]]},
 {id:'ramal-listones',plot:1286,source:'34cr',a:e,b:d,reserve:3.172,wall:[2.136,.206,white],
    entries:[gate(1.065,1.801,1.936,white,'lamasBlancas',.182,{pad:[3.447,'#ddd8c9']})],
    beams:[[1.06,2.098,2.625,.147,1.118,2.031,white],[1.966,.166,1.176,2.824,.203,.193,white]]},

 ...runs('europa-ocre-vuelta',1287,'34cs',f,e,[
    [1.617,block],[9.961,{...crosses,piers:posts(.172,8.173,2,.341,1.515,tan,cap)}],
    [13.67,block],[18.719,crosses],[null,block]]),
 ...runs('europa-ocre-piedra',1287,'34ct',g,f,[
    [14.945,{...strip,source:'34cw',reserve:3.477,piers:piers([.231,3.692,7.883,11.616,14.642],tan,1.353,.464,cap),
      ...screen([[0,4.825],[4.825,8.463,2.153],[8.463,11.208,1.642]],2.447,.734,.237,.633),
      vines:[[9.71,14.493,1.429,'#fffbea',.384]],specimens:[[11.385,1.94,4.533,'candelabro',1.034]]}],
    [19.497,{...block,piers:[lamp(2.058),lamp(3.895)],
      entries:[gate(2.978,1.337,1.621,steel,'simple',.27,{arc:[.268,steel],apron:[.282,steel],pad:[1.926,'#cbb591']})]}],
    [null,{...crosses,piers:piers([3.5],tan,1.637,.376,cap)}]]),
 // Only the start of the next frontage belongs to this view.
 {id:'europa-hojas',plot:1288,source:'34cv',a:north,b:g,reserve:3.081,
    wall:[1.582,.224,grey,null,white],piers:piers([3.428,5.06,6.18,9.824],grey,1.768,.452,white),
    entries:[gate(4.222,1.125,1.588,white,'lamasBlancas',.162,{pad:[3.615,'#c1ad9b']}),
      gate(7.986,3.158,1.542,white,'lamasBlancas',.223,{single:true,pad:[14.272,'#cac1b6']})],
    panels:[1.473,5.624].map((t,i)=>[t,i?.655:2.309,.616,.678,'lamasBlancas',white,-.016]),
    specimens:[[5.927,1.466,2.341,'yuca',.974],[2.975,1.762,2.18,'yuca',1.157]]}
]
