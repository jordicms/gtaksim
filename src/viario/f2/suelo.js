import {marcasLote} from '../marcas.js'
import {trazos,firmeSinAcera} from '../trazos.js'
import * as v from './secciones.js'

export function dibuja(view){
 if(!view.viario.runs.size)return
 marcasLote(view)
 firmeSinAcera(view)
 const {alto,treinta,rumbo,barra}=trazos(view)
 alto(v.fleming,-68,-3.6,3.4);alto(v.delicias,3015,-3.2,3.4);alto(v.xertMar,178,-1.2,1.7);alto(v.pobla,-105.5,-1.6,2.4)
 // Bandas sonoras delante de Ribalta.
 for(const x of [-28,-48,-62])for(const d of [0,.8,1.6])barra(v.fleming,x-d,-3.6,3.4,.3)
 for(const [id,n,d]of [[v.pobla,-157,-.4],[v.pobla,-92,0],[v.pobla,-12,-.5],[v.apostol,2817,-.7],[v.apostol,2852,-.7],
   [v.apostol,3016,-.7],[v.apostol,3129,-.7]])treinta(id,n,d)
 rumbo(v.ribalta,3199,0);rumbo(v.ribaltaSur,2833,1.55,0,false);rumbo(v.mohinoA,-68,1.75)
}
