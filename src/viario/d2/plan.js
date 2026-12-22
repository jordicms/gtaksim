import {perfiles,acceso,sustituidas,limites,enD2,aparcamiento,pasos,bocas,guiadas,aceras,
 ensanches,glorietas} from './secciones.js'
import {configura} from './calle.js'
import {elementos} from './elementos.js'
import {dibuja} from './suelo.js'

export const loteD2={
 profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enD2,merge:true,
 parking:aparcamiento,crossings:pasos,mouths:bocas,walks:aceras,wides:ensanches,rings:glorietas,
 guided:guiadas,mapped:true,pedestrians:true,
 configure:configura,fittings:elementos,draw:dibuja
}
