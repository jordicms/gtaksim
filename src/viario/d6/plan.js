import {perfiles,acceso,sustituidas,limites,enD6,aparcamiento,pasos,bocas,guiadas,aceras,
 ensanches,enteras} from './secciones.js'
import {configura} from './calle.js'
import {elementos} from './elementos.js'
import {dibuja} from './suelo.js'
import {portones} from '../portones.js'

export const loteD6={
 profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enD6,whole:enteras,
 parking:aparcamiento,fronts:portones.d6,crossings:pasos,mouths:bocas,walks:aceras,wides:ensanches,
 guided:guiadas,mapped:true,pedestrians:true,
 configure:configura,fittings:elementos,draw:dibuja
}
