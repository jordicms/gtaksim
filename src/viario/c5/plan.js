import {viaVerde} from '../viaVerde.js'
import {islas} from './isla.js'
import {portones} from '../portones.js'
import {perfiles,acceso,limites,enC5,aparcamiento,pasos,bocas,continuas,enteras,guiadas,aceras} from './secciones.js'
import {configura,elementos,dibuja} from './calle.js'

export const loteC5={
 profiles:perfiles,access:acceso,replaced:new Set([...viaVerde,24030626,24030674,24034433]),bounds:limites,inside:enC5,
 parking:aparcamiento,fronts:portones.c5,crossings:pasos,mouths:bocas,
 whole:enteras,continuous:continuas,walks:aceras,guided:guiadas,mapped:true,islands:islas,
 pedestrians:true,configure:configura,fittings:elementos,draw:dibuja
}
