import {caras} from './caras.js'
import vista from './vista.js'
import {boca} from '../bocas/boca.js'

// L'Apòstol Santiago delante de las dos torres de la finca 3951.
export default boca({
 id:'apostol',nombre:"Carrer de l'Apòstol Santiago, Viena",via:'Carrer',caras,vista,
 vias:[24037703,24038020,468909341],zona:[300,432,3392,3530],
 // Las dos torres y sus cuerpos bajos. Con las ocho vecinas enteras no cabía todo.
 propios:[11526,11527,11528,11529,11530,11531,11532,11533,11534,11535,11536]
})
