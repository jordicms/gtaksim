import {perfiles,acceso,limites,enD7,bocas,guiadas,ensanches} from './secciones.js'
import {configura} from './calle.js'
import {elementos} from './elementos.js'
import {dibuja} from './suelo.js'

export const loteD7={
 profiles:perfiles,access:acceso,replaced:new Set(),bounds:limites,inside:enD7,merge:true,
 parking:[],crossings:[],mouths:bocas,wides:ensanches,
 guided:guiadas,mapped:true,pedestrians:true,
 configure:configura,fittings:elementos,draw:dibuja
}
