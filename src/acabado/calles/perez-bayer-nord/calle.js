import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import vista from './vista.js'

// Passeig de Pérez Bayer, de Les Creus a pasado Correus.
export default tramo({
 id:'perez-bayer-nord',nombre:'Passeig de Pérez Bayer, tramo norte',via:'Pérez Bayer',caras:{...caras,...torres},vista,
 // Donde los datos no traen farolas, faroles de pared: sitio y forma, estimados.
 apliques:[[-861.39,-293,-0.096],[-858.95,-270.7,-0.109],[-854.09,-235.77,-0.111],
   // Los de Correus.
   [-893.18,-355.82,1.47,2],[-878.57,-350.02,-1.645],[-910.3,-354.15,1.47]],
 zona:[-880,-836,-384,-226],vias:[316359130],
 suelo:{losa:'grande'},
 locales:{direccion:/P[eé]rez Bayer, (31|35|41)(?!\d)|Correus, 1(?!\d)/,vueltas:['solet-bayer']},
 vida:{calzadas:{x0:-880,x1:-836,z0:-384,z1:-226},vencejos:-862}
})
