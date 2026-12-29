import {perfiles,acceso,sustituidas,limites,enH4,aparcamiento,pasos,bocas,guiadas,aceras,ensanches,enteras,ejes,paso,firmes} from './secciones.js'
import {callesSinAcera} from '../h3/calle.js'
import {elementos} from './elementos.js'
import {dibuja} from './suelo.js'

export const loteH4={
 profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enH4,whole:enteras,merge:true,metros:true,traces:ejes,
 parking:aparcamiento,crossings:pasos,mouths:bocas,walks:aceras,wides:ensanches,
 guided:guiadas,mapped:true,pedestrians:true,
 configure:callesSinAcera(paso,firmes),fittings:elementos,draw:dibuja
}
