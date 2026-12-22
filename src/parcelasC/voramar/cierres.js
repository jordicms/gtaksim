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
export const cortesCVoramar=cortes
