import {marcasLote} from '../marcas.js'
import {trazos,firmeSinAcera} from '../trazos.js'
import {dibujaGlorietas,dibujaIsletas} from '../glorieta.js'
import * as v from './secciones.js'

export function dibuja(view){
 if(!view.viario.runs.size)return
 marcasLote(view)
 firmeSinAcera(view)
 const en=([x,z])=>[x,view.height(x,z)+.012,z]
 for(const p of v.cunas)for(let i=1;i<p.length-1;i++)view.asphalt.tri(en(p[0]),en(p[i]),en(p[i+1]),'#ffffff')
 dibujaGlorietas(v.glorietas,view);dibujaIsletas(v.isletas,view)
 const {ceda,alto,treinta,rumbo,barra}=trazos(view)
 alto(v.fleming,-68,-3.6,3.4);alto(v.delicias,3015,-3.2,3.4);alto(v.xertMar,178,-1.2,1.7);alto(v.pobla,-105.5,-1.6,2.4)
 // Bandas sonoras delante de Ribalta.
 for(const x of [-28,-48,-62])for(const d of [0,.8,1.6])barra(v.fleming,x-d,-3.6,3.4,.3)
 for(const [id,n,d]of [[v.pobla,-157,-.4],[v.pobla,-92,0],[v.pobla,-12,-.5],[v.apostol,2817,-.7],[v.apostol,2852,-.7],
   [v.apostol,3016,-.7],[v.apostol,3129,-.7]])treinta(id,n,d)
 rumbo(v.ribalta,3199,0);rumbo(v.ribaltaSur,2833,1.55,0,false);rumbo(v.mohinoA,-68,1.75)
 for(const x of [-434,-463])ceda(v.mohinoF,x,-3.2,-.2)
 for(const z of [3092,3116])for(const d of [-1.6,1.6])rumbo(v.palmeralN,z,d)
 rumbo(v.florida,3050,0);rumbo(v.alcora,2803,0);rumbo(v.alcora,2753,0);rumbo(v.traiguera,-533,0)
}
