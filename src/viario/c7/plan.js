import {portones} from '../portones.js'
import {perfiles,acceso,sustituidas,limites,enC7,aparcamiento,pasos,bocas,guiadas,aceras,ensanches,chaflanes} from './secciones.js'
import {traza} from './trazas.js'
import {solidos} from './cierres.js'
import {configura} from './calle.js'
import {elementos} from './elementos.js'
import {dibuja} from './suelo.js'

export const loteC7={
 profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enC7,
 parking:aparcamiento,fronts:portones.c7,crossings:pasos,mouths:bocas,walks:aceras,wides:ensanches,corners:chaflanes,refine:traza,
 islands:solidos,guided:guiadas,mapped:true,pedestrians:true,
 configure:configura,fittings:elementos,draw:dibuja
}
