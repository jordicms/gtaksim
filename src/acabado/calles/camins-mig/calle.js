import {caras} from './caras.js'
import {quitando} from '../bocas/boca.js'
import {conservan} from '../bocas/conservan.js'
import {dibujadas} from '../terra/aparte.js'

// Dos cuerpos en el interior de la manzana, a la vista desde el paso.
// Solo fachadas: el suelo de los caminos es el de siempre. Las caras van a mano,
// porque ninguna vía con nombre las reúne.
const marco={x0:-590,x1:-490,z0:-605,z1:-515}
export default {id:'camins-mig',nombre:'Casas interiores de Carta Pobla',marco,fachadas:{caras:quitando(caras,[...conservan,...dibujadas]),marco}}
