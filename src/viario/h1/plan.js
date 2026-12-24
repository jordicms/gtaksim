import {cuerpos} from '../glorieta.js'
import {perfiles,acceso,sustituidas,limites,enH1,aparcamiento,pasos,bocas,guiadas,aceras,ensanches,enteras,islas,traza} from './secciones.js'
import {configura} from './calle.js'
import {elementos} from './elementos.js'
import {solidosCruce} from './autopista.js'
import {dibuja} from './suelo.js'
import {cercaPuente} from './nivel.js'

export const loteH1={
 profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enH1,whole:enteras,merge:true,metros:true,refine:traza,
 parking:aparcamiento,crossings:pasos,mouths:bocas,walks:aceras,wides:ensanches,islands:()=>[...cuerpos(islas),...solidosCruce()],
 guided:guiadas,mapped:true,pedestrians:true,
 // En el terraplén del puente no hay farolas ni pinos junto al quitamiedos.
 sinPostes:cercaPuente,
 configure:configura,fittings:elementos,draw:dibuja
}
