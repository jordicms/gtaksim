import {perfiles,acceso,sustituidas,limites,enF3,aparcamiento,pasos,bocas,guiadas,aceras,
 ensanches,enteras,glorietas,ejes,isletas} from './secciones.js'
import {configura} from './calle.js'
import {elementos} from './elementos.js'
import {dibuja} from './suelo.js'
import {cuerpos} from '../glorieta.js'
import {orejas} from './fleming.js'
import {mediana} from './mediana.js'

export const loteF3={
 profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enF3,whole:enteras,merge:true,
 parking:aparcamiento,crossings:pasos,mouths:bocas,walks:aceras,wides:ensanches,rings:glorietas,traces:ejes,
 guided:guiadas,mapped:true,pedestrians:true,
 islands:plan=>[...cuerpos([...isletas,...orejas(plan)]),...mediana(plan)],configure:configura,fittings:elementos,draw:dibuja
}
