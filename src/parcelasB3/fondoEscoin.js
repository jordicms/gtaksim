import {gate,hedge} from '../parcelasA/lindes.js'
import {screen,piers} from './perimetros.js'

// A footpath, ending at the two small offsets of the CP. No garage
// inferred along its sides. On the first two houses the street record
// is incomplete, so keep the two wickets closed on the surveyed line.
const white='#fbfaf3',blue='#294466',brown='#665345'
const a=[-313,-282.8],b=[-313.3,-278.3],c=[-314.3,-264],d=[-315.7,-243],e=[-295.9,-241.7]
const wall=[.596,.198,white],edge=[.432,.217,white]
export const fondoEscoin=[
 {id:'escoin-celosia',plot:1177,source:'34bp',a,b,reserve:2.242,wall,
   entries:[gate(1.527,1.255,1.892,brown,'arco',.179,{pad:[2.443,'#bc926c']})],
   piers:piers([.711,2.353],white,1.931),
   ...screen([[0,.53],[2.538,4.51]],2.342,.527,.021,.386)},
 hedge('escoin-pareja',1177,'34bp',b,[-293.4,-277.7],2.228,.584),
 hedge('escoin-hasta-celosia',1177,'34bp',[-292.4,-291.6],[-313.4,-293.6],1.979,.519),
 {id:'escoin-azul',plot:1176,source:'34bq',a:b,b:c,reserve:3.913,wall,
   entries:[gate(7.558,1.093,1.914,blue,'liston',.189,{pad:[2.335,'#b59d89']})],
   piers:piers([6.826,8.312],white,1.946),
   ...screen([[0,6.628],[8.501,14.334,2.458]],2.153,.526,.072,.46),
   vines:[[8.361,9.546,2.329,'#b76887',.518]]},
 {id:'escoin-seto',plot:1175,source:'34br',a:c,b:d,reserve:2.816,wall:edge,
   ...screen([[0,9.656],[9.656,17.625,2.784],[17.625,21.046,2.636]],2.34,.631,.147,.206),
   trees:[[18.327,2.829,5.483,'copa',1.567]]},
 {id:'escoin-vegas',plot:1175,source:'34bu',a:d,b:e,reserve:3.574,wall:edge,
   entries:[gate(17.649,3.407,1.934,'#454039','liston',.284,{pad:[11.731,'#dfcebd'],sections:2})],
   piers:piers([15.729,19.561],white,2.045,.381),
   ...screen([[0,4.122],[4.122,8.947,2.014],[8.947,13.109,1.897],[13.109,15.522,2.183]],2.592,.59,.131,.118)}
]
