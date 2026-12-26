import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import {frente,dibujadas} from '../terra/aparte.js'
import {quitando} from '../bocas/boca.js'

// Quatre Camins, de la avenida a les Oliveres.
export default tramo({
 id:'quatre-camins',nombre:'Carrer Quatre Camins',via:"Quatre Camins",caras:quitando({...caras,...torres},[...frente,...dibujadas]),
 zona:[-1141,-996,-78,22],relleno:1.5,
 vias:[23970224],
 // El hotel del número 1 conserva el dibujo del juego: su porche, con barandas y
 // plantas, pesa el triple de lo que cabe por local.
 locales:{direccion:/Quatre Camins, (10|20)(?!\d)/}
})
