import {perfiles,acceso,sustituidas,limites,enD5,aparcamiento,pasos,bocas,guiadas,aceras,
 ensanches} from './secciones.js'
import {configura} from './calle.js'
import {elementos} from './elementos.js'
import {dibuja} from './suelo.js'
import {portones} from '../portones.js'

export const loteD5={
 profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enD5,
 parking:aparcamiento,fronts:portones.d5,crossings:pasos,mouths:bocas,walks:aceras,wides:ensanches,
 guided:guiadas,mapped:true,pedestrians:true,
 configure:configura,fittings:elementos,draw:dibuja
}
