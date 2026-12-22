import {cortes} from './cortes.js'
import {limitesPaseo} from './cercasPaseo.js'
import {limitesCalle} from './cercasCalle.js'
import {limitesLindes} from './lindes.js'

// Jardines delanteros deducidos (BU) que sustituyen estos cierres. Cada fila
// retira uno, así que se reparten entre las filas de su finca.
const jardines={1540:[2354,2355],1707:[3870],1714:[3885],1732:[3934]}
function conJardines(rows){
 const left=Object.fromEntries(Object.entries(jardines).map(([cp,ids])=>[cp,[...ids]]))
 const out=rows.map(r=>left[r.plot]?.length?{...r,yard:left[r.plot].shift()}:r)
 for(const [cp,ids]of Object.entries(left))if(ids.length)throw Error(`CP ${cp}: sin fila para retirar ${ids}`)
 return out
}
// C, Voramar · dieciocho casillas: X de -4 a 0, Z de -11 a -8.
// Mismas filas que limitesB4 y cortesB4.
export const limitesCVoramar=conJardines([...limitesPaseo,...limitesCalle,...limitesLindes])
export const cortesCVoramar=cortes
