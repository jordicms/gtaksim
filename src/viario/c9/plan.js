import {rect} from '../../geo.js'
import {perfiles,acceso,sustituidas,limites,enC9,aparcamiento,pasos,bocas,guiadas,aceras} from './secciones.js'
import {ejes,traza} from './trazas.js'
import {solidos} from './cierres.js'
import {configura} from './calle.js'
import {elementos} from './elementos.js'
import {dibuja} from './suelo.js'

// Itinerarios fijos del paseo fotográfico, la terraza y el acceso
// de la clínica. Reservas independientes del cálculo de cada GPS.
const libres=[
 {p:rect(-19,-1671.64,3.8,1.01)},
 {p:rect(-16.46,-1688.44,2.4,.94)},
 {p:rect(148.95,-1873.62,2.34,1.15)}
]

export const loteC9={
 profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enC9,
 parking:aparcamiento,crossings:pasos,mouths:bocas,walks:aceras,traces:ejes,refine:traza,
 islands:solidos,fronts:libres,guided:guiadas,mapped:true,pedestrians:true,
 configure:configura,fittings:elementos,draw:dibuja
}
