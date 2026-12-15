import {terraceStops} from '../src/nightTour.js'
import {checkWalk} from './probarPaseo.mjs'

await checkWalk({stops:terraceStops,group:'Pubs',route:'noches',link:'#pubWalk',tour:'#eveningTour',
 start:/Estació/,end:/Una noche en Els Dolors/,shop:'local-el-corb',distance:568})
