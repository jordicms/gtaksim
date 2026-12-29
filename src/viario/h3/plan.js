import {perfiles,acceso,sustituidas,limites,enH3,aparcamiento,pasos,bocas,guiadas,aceras,ensanches,enteras,ejes,paso,firmes} from './secciones.js'
import {callesSinAcera} from './calle.js'
import {elementos} from './elementos.js'
import {dibuja} from './suelo.js'

export const loteH3={
 profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enH3,whole:enteras,merge:true,metros:true,traces:ejes,
 parking:aparcamiento,crossings:pasos,mouths:bocas,walks:aceras,wides:ensanches,
 guided:guiadas,mapped:true,pedestrians:true,
 configure:callesSinAcera(paso,firmes),fittings:elementos,draw:dibuja
}
