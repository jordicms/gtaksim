import {runs} from '../parcelasA/lindes.js'
import {bend} from '../parcelasB3/perimetros.js'
import {leaf,jambs,bed} from './huecos.js'

const beige='#ddc4a0',old='#cebe9e',wire='#7c7868',green='#49694c'
const fence={wall:[.827,.189,'#ccc6ac','viejo'],top:[1.122,'alambre',wire,2.528],noRim:true,stiles:[3.02,wire,.045]}
const gate=leaf(1.896,1.261,1.572,green,'tijera',{pad:[1.869,'#bdad8e']})
const side=[[-771.6,128.4],[-768.3,130.5],[-765.5,131.8],[-763,132.5],[-752.6,135.3],[-750.2,132.4],[-752.3,106.9],[-755.8,105.4],[-773.3,104.6]]

// Blank garage return above Peris. Leave the 2.75 m public lane between
// the two CP open, including at the former corner of the compact fence.
export const romerets=[
 {id:'romerets-32',plot:5483,source:'41n',a:[-773.3,104.6],b:[-779.4,104.3],
   wall:[1.163,.231,beige,'rustico','#b97652'],entries:[gate],piers:jambs(gate,.236,1.625,beige,'#b3754d'),
   shoots:[[2.701,5.972,1.203,1.051,'#9b6155'],[.051,1.138,1.215,.678]],panels:[[2.874,.328,.318,1.146,null,'#555148']],
   beds:[bed('#907c5d',.311,5.976,.219,1.785)]},
 {id:'romerets-celosia',plot:5483,source:'41x',a:[-782.4,104.1],b:[-787.3,103.8],
   wall:[.616,.242,beige,'rustico'],top:[1.213,'ovalos','#e9cea1',1.33],noRim:true,
   bands:[[0,4.91,1.799,.084,'#b27554',-.009,.265]],trees:[[1.474,1.46,3.717,'copa',1.17]],fans:[[3.637,2.432,4.92,1.142]]},
 {id:'romerets-canas',plot:5483,source:'41h',a:[-790.6,109.4],b:[-790.1,115.7],
   wall:[1.695,.267,old,'viejo'],panels:[[2.831,3.382,1.021,.239,'pintada','#c9bab0']],
   reserve:[[-790.6,109.4],[-783.3,104.2],[-779.7,122.8],[-790.1,115.7]],
   trees:[[1.18,2.173,6.51,'copa',1.163],[4.685,2.683,5.068,'copa',1.119]],shoots:[[3.817,6.313,1.51,1.728]]},
 ...runs('romerets-fondo',5483,'41j',[-790.1,115.7],[-779.7,122.8],[
   [5.051,{wall:[1.116,.267,old,'viejo'],shoots:[[1.074,5.051,1.073,1.263]]}],
   [0,{wall:[.692,.319,old,'mamposteria'],top:[.478,'ladrillo','#dc8858',1.14],noRim:true,
     trees:[[3.391,1.923,5.07,'copa',1.343]],shoots:[[0,5.971,1.088,.623]]}]]),
 {id:'romerets-fondo-este',plot:5483,source:'41j',a:[-779.7,122.8],b:side[0],
   wall:[1.505,.254,old,'viejo'],panels:[[4.826,3.089,.741,.42,'pintada','#96877a']],trees:[[3.617,2.444,3.11,'copa',.876]]},
 {id:'romerets-pared',plot:5483,source:'41j',a:side[0],b:side.at(-1),wall:[1.81,.247,old,'pelado'],
   shoots:[[10.391,16.371,1.752,.741,'#a45087'],[18.047,23.762,1.703,1.146,'#b65386']]},
 ...bend('romerets-solar',5484,'41z',side,fence),
 {id:'romerets-hierba',plot:5484,source:'41i',a:side[7],b:side[8],wall:[0,.017],
   beds:[['#909857',[.061,.217],[17.217,.217],[14.505,23.553],[11.303,25.39],[8.413,26.57],
     [5.941,27.15],[-4.436,29.456],[-6.58,26.618],[-3.347,1.501]]] }
]
