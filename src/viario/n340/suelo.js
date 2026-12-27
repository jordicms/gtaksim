import {puente} from './trazas.js'
import * as enlace from './heliopolis.js'
import * as tramos from './tramos.js'
import * as rotondas from './rotondas.js'
import {solidosAquarama} from './aquarama.js'
import {dibujaCostera,solidosCostera} from './costera.js'

export const solidos=plan=>[...enlace.solidos(),...rotondas.solidosRotondas(),...tramos.solidosTramos(plan),...solidosCostera(),...solidosAquarama()]
export function dibuja(view){
 if(!view.viario.runs.get(puente))return
 enlace.dibujaEnlace(view)
 rotondas.dibujaRotondas(view)
 tramos.dibujaTramos(view)
 dibujaCostera(view)
}
