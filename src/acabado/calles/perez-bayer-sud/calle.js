import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import vista from './vista.js'

// Passeig de Pérez Bayer, de pasado Correus a la rotonda del Pont de Ferro.
export default tramo({
 id:'perez-bayer-sud',nombre:'Passeig de Pérez Bayer, tramo sur',via:'Pérez Bayer',caras:{...caras,...torres},vista,
 zona:[-892,-846,-512,-384],vias:[316359130],
 // Carrer de la Mar. En la ortofoto se ven tres luminarias, a menos de 6 m de estas.
 apliques:[[-891.58,-408.58,-1.688],[-883.62,-413.65,1.485],[-874.9,-410.59,-1.688]],
 suelo:{losa:'grande'},
 locales:{direccion:/P[eé]rez Bayer, (51|55|59|79)(?!\d)/},
 vida:{calzadas:{x0:-892,x1:-846,z0:-512,z1:-384},vencejos:-870}
})
