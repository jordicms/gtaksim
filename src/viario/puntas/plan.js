import {perfiles,acceso,sustituidas,limites,prestado,dentro,pasos,bocas,guiadas,aceras,ensanches,enteras} from './secciones.js'
import {configura} from './calle.js'
import {dibuja} from './suelo.js'

export const lotePuntas={
 profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,prestado,inside:dentro,whole:enteras,merge:true,metros:true,
 parking:[],crossings:pasos,mouths:bocas,walks:aceras,wides:ensanches,
 guided:guiadas,mapped:true,pedestrians:true,
 configure:configura,fittings:()=>{},draw:dibuja
}
