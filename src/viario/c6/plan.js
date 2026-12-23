import {rect} from '../../geo.js'
import {pinarDoors,approachPinar} from '../../pinarlandia.js'
import {nordDoors,approachNord} from '../../nord.js'
import {continuas} from '../c5/secciones.js'
import {portones} from '../portones.js'
import {perfiles,acceso,sustituidas,limites,enC6,aparcamiento,pasos,bocas,guiadas,aceras,ensanches,glorietas,traza} from './secciones.js'
import {configura,elementos,dibuja} from './calle.js'
import {islas} from './medianas.js'

// Los puntos de llegada fijos se miden desde las puertas del edificio.
// La reserva no lee el directorio que se genera a partir del viario.
const puertas=[]
for(const [tabla,punto] of [[pinarDoors,approachPinar],[nordDoors,approachNord]]){
 for(const id of Object.keys(tabla)){
   const p=punto(id)
   if(enC6(...p))puertas.push({p:rect(...p,1.3,1.3)})
 }
}

export const loteC6={
 profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enC6,
 parking:aparcamiento,crossings:pasos,mouths:bocas,walks:aceras,wides:ensanches,
 continuous:continuas,refine:traza,rings:glorietas,islands:islas,fronts:[...puertas,...portones.c6],
 guided:guiadas,mapped:true,pedestrians:true,
 configure:configura,fittings:elementos,draw:dibuja
}
