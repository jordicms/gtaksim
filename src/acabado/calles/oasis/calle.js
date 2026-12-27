import {caras} from './caras.js'
import vista from './vista.js'
import {boca} from '../bocas/boca.js'

// El hotel de la Parreta (finca 261). Sus cuerpos quedan a más de 42 m de la vía.
const calle=boca({
 id:'oasis',nombre:'Carrerassa de la Parreta, hotel',via:'Parreta',caras,vista,
 vias:[23926841,586081138],zona:[-2415,-2305,3205,3262]
})
Object.assign(calle.fachadas.mirar,{fondo:95})
// La nave larga del jardín y su torre de escalera se ven desde los caminos de
// detrás, no desde la Parreta: van a mano, porque `mirar` solo busca desde ella.
Object.assign(calle.fachadas.caras,{'-2377.6,3163.3/-2370.5,3095.8/2':0,'-2365.0,3091.4/-2357.9,3092.1/2':0,'-2357.9,3092.1/-2365.5,3164.5/2':0,
 '-2377.6,3163.3/-2365.5,3164.5/3':75,'-2365.0,3091.4/-2365.5,3096.3/3':56,'-2365.5,3096.3/-2370.5,3095.8/3':56})
Object.assign(calle.fachadas.marco,{z0:3085})
export default calle
