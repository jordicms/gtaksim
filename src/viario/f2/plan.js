import {perfiles,acceso,sustituidas,limites,enF2,aparcamiento,pasos,bocas,guiadas,aceras,
 ensanches,enteras,glorietas,ejes,isletas} from './secciones.js'
import {cuerpos} from '../glorieta.js'
import {configura} from './calle.js'
import {elementos} from './elementos.js'
import {dibuja} from './suelo.js'

export const loteF2={
 profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enF2,whole:enteras,merge:true,
 parking:aparcamiento,crossings:pasos,mouths:bocas,walks:aceras,wides:ensanches,rings:glorietas,traces:ejes,
 guided:guiadas,mapped:true,pedestrians:true,
 islands:cuerpos(isletas),configure:configura,fittings:elementos,draw:dibuja
}
