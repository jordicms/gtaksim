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
 const {alto,treinta,marca,barra}=trazos(view)
 for(const z of [3411,3512,3664,3808,3922])treinta(v.apostol,z,-.6)
 alto(v.hierro,167,-2.6,2.6)
 // El Serradal: borde continuo a la izquierda y discontinuo ante el arcén.
 marca(v.serradalS,-2.5,{a:3480,b:4566})
 for(const [a,b,d]of [[4566,4370,2.9],[4370,4170,3.2],[4170,3970,3.4],[3970,3700,3.6],[3700,3530,3.1]])marca(v.serradalS,d,{a,b,trazo:1,paso:2})
 for(const z of [4115,4104.5,4099.5])barra(v.serradalS,z,-2.4,.2,.5)
 for(const z of [4139.5,4134.5,4124])barra(v.serradalS,z,.4,3.2,.5)
}
