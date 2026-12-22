import {perfiles,acceso,sustituidas,limites,enD4,aparcamiento,pasos,bocas,guiadas,aceras,
 ensanches} from './secciones.js'
import {configura} from './calle.js'
import {elementos} from './elementos.js'
import {dibuja} from './suelo.js'

export const loteD4={
 profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enD4,
 parking:aparcamiento,crossings:pasos,mouths:bocas,walks:aceras,wides:ensanches,
 guided:guiadas,mapped:true,pedestrians:true,
 configure:configura,fittings:elementos,draw:dibuja
}
