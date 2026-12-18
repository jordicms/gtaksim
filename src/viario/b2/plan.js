import {planLote} from '../lote.js'
import {marcasLote,carrilSobreAcera} from '../marcas.js'
import {perfiles,acceso,sustituidas,limites,enB2,aparcamiento,pasos,bocas,aceras} from './secciones.js'

// El carril bici de Muntaner sigue por la acera norte hasta Ausiàs March.
function marcasB2(view){
 marcasLote(view)
 return carrilSobreAcera(view,32602189,25924252,1,enB2)
}

// El lote B2 es un plan aparte con la misma forma que los de A y B1.
// El tráfico conserva la anchura cartográfica y las reglas generales.
export const loteB2={profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enB2,
 parking:aparcamiento,crossings:pasos,mouths:bocas,walks:aceras,draw:marcasB2,mapped:true,
 // Dolors pasa de una franja de casillas a la otra dentro del lote.
 merge:true}

export const planB2=(map,setbacks,obstacles,parked)=>planLote(loteB2,'b2',map,setbacks,obstacles,parked)
