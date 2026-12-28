import {cortes} from './cortes.js'
import {limitesPaseo} from './cercasPaseo.js'
import {limitesCalle} from './cercasCalle.js'
import {limitesPoniente} from './cercasPoniente.js'
import {limitesLinde} from './linde.js'
import {limitesLindes} from './lindes.js'

// Jardines delanteros deducidos (BU) que sustituyen estos cierres. Cada fila
// retira uno, así que se reparten entre las filas de su finca.
const jardines={1540:[2354,2355],1545:[2440],1547:[2465,2466],1548:[2467],1558:[2634,2637],1562:[2621,2704],1567:[2875],1575:[2942],1576:[2943],
 1584:[2976],1585:[2978],1600:[3075],1607:[3145,3154,3156,3160,3161,3163,3164,3166],1609:[3171],1615:[3188],1707:[3870],1714:[3885],1732:[3934]}
function conJardines(rows){
 const left=Object.fromEntries(Object.entries(jardines).map(([cp,ids])=>[cp,[...ids]]))
 const out=rows.map(r=>left[r.plot]?.length&&r.entries?.length?{...r,yard:left[r.plot].shift()}:r)
 for(const [cp,ids]of Object.entries(left))if(ids.length)throw Error(`CP ${cp}: sin fila para retirar ${ids}`)
 return out
}
// C, Voramar · dieciocho casillas: X de -4 a 0, Z de -11 a -8.
// Mismas filas que limitesB4 y cortesB4.
export const limitesCVoramar=conJardines([...limitesPaseo,...limitesCalle,...limitesPoniente,...limitesLinde,...limitesLindes])
// El seto deducido del lado norte de Ràdio Castelló: lo sustituye calleviva/sueltos.js.
const radio=[
 ['b',2488,0,'-400.9,-1368.2/-405.7,-1368.6',0,1,'V2024'],
 ['b',2489,0,'-405.7,-1368.6/-410.6,-1369',0,1,'V2024'],
 ['b',2490,0,'-410.6,-1369/-415.5,-1369.5',0,1,'V2024'],
 ['b',2491,0,'-415.5,-1369.5/-420.4,-1369.9',0,1,'V2024'],
 ['b',2492,0,'-420.4,-1369.9/-425.2,-1370.3',0,1,'V2024'],
 ['b',2493,0,'-425.2,-1370.3/-430.1,-1370.7',0,1,'V2024'],
 ['b',2494,0,'-431.9,-1370.8/-436.5,-1371.2',0,1,'V2024'],
 ['b',2495,0,'-436.5,-1371.2/-441.1,-1371.7',0,1,'V2024'],
 ['b',2496,0,'-441.1,-1371.7/-445.8,-1372.1',0,1,'V2024'],
 ['b',2497,0,'-445.8,-1372.1/-450.4,-1372.6',0,1,'V2024'],
 ['b',2498,0,'-450.4,-1372.6/-455,-1373',0,1,'V2024'],
 ['b',2499,0,'-455,-1373/-459.6,-1373.4',0,1,'V2024'],
 ['b',2500,0,'-459.6,-1373.4/-464.2,-1373.9',0,1,'V2024'],
 ['b',2501,0,'-464.2,-1373.9/-468.9,-1374.3',0,1,'V2024'],
 ['b',2502,0,'-468.9,-1374.3/-473.5,-1374.8',0,1,'V2024'],
 ['b',2503,0,'-473.5,-1374.8/-478.1,-1375.2',0,1,'V2024']
]
export const cortesCVoramar=[...cortes,...radio]
