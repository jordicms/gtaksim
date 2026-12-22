import {rect} from '../../geo.js'
import {trips} from '../../trips.js'
import {perfiles,acceso,sustituidas,limites,enC8,aparcamiento,pasos,bocas,guiadas,aceras,chaflanes} from './secciones.js'
import {ejes,traza} from './trazas.js'
import {portones} from '../portones.js'
import {solidos} from './cierres.js'
import {configura} from './calle.js'
import {elementos} from './elementos.js'
import {dibuja} from './suelo.js'

// Los tres viajes de las fachadas se incorporaron después del
// inventario. Reservar su punto fijo de llegada al aparcar.
const llegadas=new Set(['la-reja-de-alger','los-arcos-de-dinamarca','las-casas-de-gozalbo'])
const libres=trips.filter(t=>llegadas.has(t.id)).map(t=>({p:rect(...t.point,1.34,1.34)}))

export const loteC8={
 profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enC8,
 parking:aparcamiento,crossings:pasos,mouths:bocas,walks:aceras,corners:chaflanes,traces:ejes,refine:traza,
 islands:solidos,fronts:[...libres,...portones.c8],guided:guiadas,mapped:true,pedestrians:true,
 configure:configura,fittings:elementos,draw:dibuja
}
