import {firmeSinAcera} from '../trazos.js'
import {banda} from '../h3/suelo.js'
import {remates} from '../../parcelasH/bartola/remates.js'
import * as v from './secciones.js'

export function dibuja(view){
 if(!view.viario.runs.size)return
 firmeSinAcera(view)
 for(const [id,a,b,w,c]of v.firmes)banda(view,view.gravel,[id,a,b,0,w,c],.03)
 for(const [id,a,b,d,w]of v.remiendos)banda(view,view.asphalt,[id,a,b,d,w,'#8b8b88'],.034)
 remates(view)
}
