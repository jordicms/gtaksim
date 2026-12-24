import {perfiles,acceso,sustituidas,limites,enH2,aparcamiento,pasos,bocas,guiadas,aceras,
 ensanches,enteras,ejes,traza} from './secciones.js'
import {configura} from './calle.js'
import {elementos} from './elementos.js'
import {dibuja} from './suelo.js'

export const loteH2={
 profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enH2,whole:enteras,merge:true,metros:true,refine:traza,
 parking:aparcamiento,crossings:pasos,mouths:bocas,walks:aceras,wides:ensanches,traces:ejes,
 guided:guiadas,mapped:true,pedestrians:true,
 configure:configura,fittings:elementos,draw:dibuja
}
