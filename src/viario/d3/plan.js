import {perfiles,acceso,sustituidas,limites,enD3,aparcamiento,pasos,bocas,guiadas,aceras,
 ensanches} from './secciones.js'
import {configura} from './calle.js'
import {elementos} from './elementos.js'
import {dibuja} from './suelo.js'

export const loteD3={
 profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enD3,
 parking:aparcamiento,crossings:pasos,mouths:bocas,walks:aceras,wides:ensanches,
 guided:guiadas,mapped:true,pedestrians:true,
 configure:configura,fittings:elementos,draw:dibuja
}
