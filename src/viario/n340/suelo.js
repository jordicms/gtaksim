import {puente} from './trazas.js'
import * as enlace from './heliopolis.js'
import * as tramos from './tramos.js'
import * as rotondas from './rotondas.js'

export const solidos=plan=>[...enlace.solidos(),...rotondas.solidosRotondas(),...tramos.solidosTramos(plan)]
export function dibuja(view){
 if(!view.viario.runs.get(puente))return
 enlace.dibujaEnlace(view)
 rotondas.dibujaRotondas(view)
 tramos.dibujaTramos(view)
}
