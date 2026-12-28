import {alumbra} from '../postes.js'
import {planLote} from '../lote.js'
import {rect} from '../../geo.js'
import {marcasLote} from '../marcas.js'
import {losasBayer} from '../casco.js'
import {perfiles,acceso,sustituidas,limites,enB3,aparcamiento,pasos,bocas,aceras,guiadas} from './secciones.js'

// Jaume I (467794289). Proyección de los portones de B3.3 sobre el
// cordón. Reservas de aparcamiento, sin cambiar el bordillo ni la finca.
// Se protege el paso de 2,252 m. En Pinos se reserva toda la luz
// porque al girar también se barre el extremo del coche anterior.
const portones=[
 {p:rect(-445.68,-218.80,2.01,4.116)}, // Pinos
 {p:rect(-445.66,-268.00,2.01,2.252)}, // Mallorquinas
 {p:rect(-455.18,-200.04,2.17,2.252)}  // Marco gris
]

// El lote B3 es un plan aparte con la misma forma que los de A, B1 y B2.
// El tráfico conserva la anchura cartográfica y las reglas generales.
export const loteB3={profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enB3,
 parking:aparcamiento,fronts:portones,crossings:pasos,mouths:bocas,walks:aceras,draw:marcasLote,configure:losasBayer,mapped:true,guided:guiadas,
 fittings:f=>alumbra(f,'b3')}

export const planB3=(map,setbacks,obstacles,parked)=>planLote(loteB3,'b3',map,setbacks,obstacles,parked)
