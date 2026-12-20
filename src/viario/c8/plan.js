import {perfiles,acceso,sustituidas,limites,enC8,aparcamiento,pasos,bocas,guiadas,aceras,chaflanes} from './secciones.js'
import {ejes,traza} from './trazas.js'
import {solidos} from './cierres.js'
import {configura} from './calle.js'
import {elementos} from './elementos.js'
import {dibuja} from './suelo.js'

export const loteC8={
 profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enC8,
 parking:aparcamiento,crossings:pasos,mouths:bocas,walks:aceras,corners:chaflanes,traces:ejes,refine:traza,
 islands:solidos,guided:guiadas,mapped:true,pedestrians:true,
 configure:configura,fittings:elementos,draw:dibuja
}
