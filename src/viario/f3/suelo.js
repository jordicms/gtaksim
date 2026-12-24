import {marcasLote} from '../marcas.js'
import {trazos,firmeSinAcera} from '../trazos.js'
import {dibujaIsletas} from '../glorieta.js'
import * as v from './secciones.js'

export function dibuja(view){
 if(!view.viario.runs.size)return
 marcasLote(view)
 firmeSinAcera(view)
 const en=([x,z])=>[x,view.height(x,z)+.012,z]
 for(const p of v.cunas)for(let i=1;i<p.length-1;i++)view.asphalt.tri(en(p[0]),en(p[i]),en(p[i+1]),'#ffffff')
 dibujaIsletas(v.isletas,view)
 const {alto,treinta}=trazos(view)
 for(const z of [3411,3512,3664,3808,3922])treinta(v.apostol,z,-.6)
 alto(v.hierro,167,-2.6,2.6)
}
