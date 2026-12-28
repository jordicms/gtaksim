import {planLote} from '../lote.js'
import {perfiles,acceso,sustituidas,limites,enB1,aparcamiento,pasos,bocas,aceras} from './secciones.js'
import {marcasB1} from './marcas.js'
import {aceras as suelos,arbolado} from '../muntaner.js'
import {patiosB1,postesLona} from '../../acabado/patiosB1.js'

// El lote B1 es un plan aparte con la misma forma que el de A.
export const loteB1={profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enB1,
 parking:aparcamiento,crossings:pasos,mouths:bocas,walks:aceras,islands:postesLona,
 draw(vista){
   marcasB1(vista)
   patiosB1(vista)
 },
 // El tráfico conserva la anchura cartográfica y las reglas generales
 // de carril, prioridad y giro. Con la sección dibujada en la red, los
 // coches de Ferran d'Aragó y Montevideo quedaban frente a frente.
 mapped:true,configure:suelos,fittings:f=>arbolado(f,enB1)}

export const planB1=(map,setbacks,obstacles,parked)=>planLote(loteB1,'b1',map,setbacks,obstacles,parked)
