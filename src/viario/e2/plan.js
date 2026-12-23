import {perfiles,acceso,sustituidas,limites,enE2,aparcamiento,pasos,bocas,guiadas,aceras,
 ensanches,enteras} from './secciones.js'
import {configura} from './calle.js'
import {elementos} from './elementos.js'
import {dibuja} from './suelo.js'
import {solidos} from './muros.js'

export const loteE2={
 profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enE2,whole:enteras,merge:true,
 parking:aparcamiento,crossings:pasos,mouths:bocas,walks:aceras,wides:ensanches,
 guided:guiadas,mapped:true,pedestrians:true,
 islands:solidos,configure:configura,fittings:elementos,draw:dibuja
}
