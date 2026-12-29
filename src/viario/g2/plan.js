import {perfiles,acceso,sustituidas,limites,enG2,aparcamiento,pasos,bocas,guiadas,aceras,ensanches,enteras,ejes} from './secciones.js'
import {configura} from './calle.js'
import {elementos} from './elementos.js'
import {dibuja} from './suelo.js'

export const loteG2={
 profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enG2,whole:enteras,merge:true,metros:true,traces:ejes,
 parking:aparcamiento,crossings:pasos,mouths:bocas,walks:aceras,wides:ensanches,
 guided:guiadas,mapped:true,pedestrians:true,
 configure:configura,fittings:elementos,draw:dibuja
}
