import {caras} from './caras.js'
import {quitando} from '../bocas/boca.js'
import {conservan} from '../bocas/conservan.js'
import {dibujadas} from '../terra/aparte.js'

// Cuerpo bajo del interior que se ve desde un paso a la playa.
// Solo fachadas: el suelo de los caminos es el de siempre. Las caras van a mano,
// porque ninguna vía con nombre las reúne.
const marco={x0:-60,x1:-20,z0:160,z1:195}
export default {id:'camins-torre',nombre:'Cuerpo bajo junto a la Torre',marco,fachadas:{caras:quitando(caras,[...conservan,...dibujadas]),marco}}
