import {rect} from '../../geo.js'
import {perfiles,acceso,sustituidas,limites,enC8,aparcamiento,pasos,bocas,guiadas,aceras,chaflanes} from './secciones.js'
import {ejes,traza} from './trazas.js'
import {portones} from '../portones.js'
import {solidos} from './cierres.js'
import {configura} from './calle.js'
import {elementos} from './elementos.js'
import {dibuja} from './suelo.js'

// Los tres viajes de las fachadas se incorporaron después del
// inventario. Reservar su punto fijo de llegada al aparcar.
// La reja de l'Alger, los arcos de Dinamarca y las casas de Gozalbo.
const libres=[[-354.64,-1455.59],[-472.233,-1449.839],[-386,-1458.55]].map(p=>({p:rect(...p,1.34,1.34)}))

export const loteC8={
 profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enC8,
 parking:aparcamiento,crossings:pasos,mouths:bocas,walks:aceras,corners:chaflanes,traces:ejes,refine:traza,
 islands:solidos,fronts:[...libres,...portones.c8],guided:guiadas,mapped:true,pedestrians:true,
 configure:configura,fittings:elementos,draw:dibuja
}
