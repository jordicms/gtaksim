import {caras} from './caras.js'
import {quitando} from '../bocas/boca.js'
import {conservan} from '../bocas/conservan.js'
import {dibujadas} from '../terra/aparte.js'

// Casas sueltas entre la vía y las villas. Solo se ven desde caminos.
// Solo fachadas: el suelo de los caminos es el de siempre. Las caras van a mano,
// porque ninguna vía con nombre las reúne.
const marco={x0:-770,x1:-270,z0:-2150,z1:-1590}
export default {id:'camins-nord',nombre:'Casas junto a los caminos del norte',marco,fachadas:{caras:quitando(caras,[...conservan,...dibujadas]),marco}}
