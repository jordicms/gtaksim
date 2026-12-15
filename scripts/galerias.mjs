import {galleryStops} from '../src/galleryTour.js'
import {checkWalk} from './probarPaseo.mjs'

await checkWalk({stops:galleryStops,group:'Costa',route:'galerias',link:'#galleryWalk',tour:'#galleryTour',
 start:/El Punto/,end:/Playa de Eurosol/,shop:'local-angelo-eurosol',distance:553,short:true})
