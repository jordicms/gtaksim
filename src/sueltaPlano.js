import {abrePozo,cierraPozo} from './geo.js'
import {sueltaCaras} from './parcelasA/alzados.js'
import {lotPlan} from './parcelasA/parcelas.js'
import {partyWalls} from './partyWalls.js'
import {privatePools} from './privatePools.js'

// Lo que solo hace falta para montar la ciudad. En el teléfono son unos 45 MB que se
// quedaban toda la partida: los obstáculos ya están en los índices (buildingIndex), y cada
// edificio tiene sus caras. `abrePozo` va antes del primer índice.
export {abrePozo}
export function sueltaPlano(map){
 cierraPozo();sueltaCaras()
 for(const plan of [map.street,lotPlan(map),partyWalls(map),privatePools(map)])if(plan?.obstacles)plan.obstacles.length=0
}
