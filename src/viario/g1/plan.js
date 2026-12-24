import {cuerpos} from '../glorieta.js'
import {perfiles,acceso,sustituidas,limites,enG1,aparcamiento,pasos,bocas,guiadas,aceras,
 ensanches,enteras,glorietas,islas,ejes,traza} from './secciones.js'
import {configura} from './calle.js'
import {elementos} from './elementos.js'
import {dibuja} from './suelo.js'

export const loteG1={
 profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enG1,whole:enteras,merge:true,metros:true,refine:traza,
 parking:aparcamiento,crossings:pasos,mouths:bocas,walks:aceras,wides:ensanches,rings:glorietas,islands:cuerpos(islas),traces:ejes,
 guided:guiadas,mapped:true,pedestrians:true,
 configure:configura,fittings:elementos,draw:dibuja
}
