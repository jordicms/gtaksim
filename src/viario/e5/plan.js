import {perfiles,acceso,sustituidas,limites,enE5,aparcamiento,pasos,bocas,guiadas,aceras,
 ensanches,enteras} from './secciones.js'
import {configura} from './calle.js'
import {elementos} from './elementos.js'
import {dibuja} from './suelo.js'

export const loteE5={
 profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enE5,whole:enteras,merge:true,
 parking:aparcamiento,crossings:pasos,mouths:bocas,walks:aceras,wides:ensanches,
 guided:guiadas,mapped:true,pedestrians:true,
 configure:configura,fittings:elementos,draw:dibuja
}
