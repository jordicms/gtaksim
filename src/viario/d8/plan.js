import {perfiles,acceso,sustituidas,enteras,limites,enD8,bocas,guiadas,ensanches,aceras} from './secciones.js'
import {configura} from './calle.js'
import {dibuja} from './suelo.js'

export const loteD8={
 profiles:perfiles,access:acceso,replaced:sustituidas,whole:enteras,bounds:limites,inside:enD8,
 parking:[],crossings:[],mouths:bocas,walks:aceras,wides:ensanches,
 guided:guiadas,mapped:true,pedestrians:true,
 configure:configura,draw:dibuja
}
