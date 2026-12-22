import {fila} from '../../parcelasC/casco/cierres.js'
import {vallas} from './vallas.js'
import {lindes,cortesLindes} from './lindes.js'

// D sur · dieciocho casillas: X de -7 a 0 en Z 5 y toda la fila Z 6.
// vallas.js dice cómo es cada cierre y lindes.js, por dónde pasa y dónde abre.
// Tapia lisa entre las villas de la playa. No se ve desde la calle: estimada.
const lado={source:'E',st:{muro:[1.587,.187,'#ebe5d8']}}
export const limitesDSur=[...lindes].flatMap(([cp,[lines,gates,yards,,sides=[]]])=>[
 ...lines.map((line,j)=>fila(cp,vallas.get(cp),line,j,gates,yards[j],'sur')),
 ...sides.map((line,j)=>fila(cp,lado,line,'m'+j,[],undefined,'sur'))])
export const cortesDSur=cortesLindes
