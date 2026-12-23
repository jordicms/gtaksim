import {fila} from '../../parcelasC/casco/cierres.js'
import {vallas} from './vallas.js'
import {lindes,cortesLindes,calles} from './lindes.js'

// F sur · Heliòpolis sur y la Ratlla. vallas.js dice cómo es cada cierre y
// lindes.js, por dónde pasa y dónde abre. Al paseo de Ferrandis Salvador ya le
// ponen su valla heliopolis.js, bassot.js y ratlla.js: ese frente no se repite.
const delPaseo=(cp,j)=>calles.get(cp)?.[j]?.includes('Ferrandis')
export const limitesFSur=[...lindes].flatMap(([cp,[lines,gates,yards]])=>lines.flatMap((line,j)=>delPaseo(cp,j)?[]:[fila(cp,vallas.get(cp),line,j,gates.filter(g=>g[0]===j),yards[j],'f-sur')]))
export const cortesFSur=cortesLindes
