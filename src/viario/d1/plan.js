import {perfiles,acceso,sustituidas,limites,enD1,aparcamiento,pasos,bocas,guiadas,aceras,completas} from './secciones.js'
import {traza,bodolz,ejes} from './trazas.js'
import {configura} from './calle.js'
import {defensas} from './enlace.js'
import {pretiles} from './farja.js'
import {islas} from './islas.js'
import {elementos} from './elementos.js'
import {dibuja} from './suelo.js'

export const loteD1={
 profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enD1,
 continuous:new Set([586081323,705754432,bodolz]),
 parking:aparcamiento,crossings:pasos,mouths:bocas,walks:aceras,traces:ejes,refine:traza,whole:completas,
 islands:plan=>[...islas,...pretiles,...defensas(plan)],
 guided:guiadas,mapped:true,pedestrians:true,cycles:[[bodolz,1,1.34]],
 configure:configura,fittings:elementos,draw:dibuja
}
