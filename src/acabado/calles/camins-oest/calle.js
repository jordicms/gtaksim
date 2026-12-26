import {caras} from './caras.js'
import {quitando} from '../bocas/boca.js'
import {conservan} from '../bocas/conservan.js'
import {dibujadas} from '../terra/aparte.js'

// Casas sueltas entre la N-340 y el casco. Solo se ven desde caminos.
// Solo fachadas: el suelo de los caminos es el de siempre. Las caras van a mano,
// porque ninguna vía con nombre las reúne.
const marco={x0:-1270,x1:-880,z0:-1920,z1:-985}
export default {id:'camins-oest',nombre:'Casas junto a los caminos del oeste',marco,fachadas:{caras:quitando(caras,[...conservan,...dibujadas]),marco}}
