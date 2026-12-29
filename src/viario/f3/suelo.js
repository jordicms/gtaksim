import {marcasLote,carrilSobreAcera} from '../marcas.js'
import {trazos,firmeSinAcera} from '../trazos.js'
import {dibujaIsletas} from '../glorieta.js'
import * as v from './secciones.js'
import {pintaFleming} from './fleming.js'
import {pintaPlaya} from './playa.js'
import {dibujaMediana} from './mediana.js'

export function dibuja(view){
 if(!view.viario.runs.size)return
 marcasLote(view)
 firmeSinAcera(view)
 const en=([x,z])=>[x,view.height(x,z)+.012,z]
 for(const p of v.cunas)for(let i=1;i<p.length-1;i++)view.asphalt.tri(en(p[0]),en(p[i]),en(p[i+1]),'#ffffff')
 dibujaIsletas(v.isletas,view)
 const {alto,treinta,marca,barra,cebreado,linea,banda,orilla}=trazos(view)
 pintaFleming(view);pintaPlaya(view)
 // Apòstol Santiago: raya continua del lado del mar, que deja una senda junto a la tapia.
 orilla(v.apostol,-1)
 banda(v.mohinoC,1,88,-8);banda(v.mohinoC,-1,88,12)
 for(const z of [3411,3512,3664,3808,3922])treinta(v.apostol,z,-.6)
 alto(v.hierro,167,-2.6,2.6)
 // La Ratlla: el carril rojo, la raya entre las dos calzadas y las filas de coches.
 for(const [id,k]of [[v.camiR,-1],[v.camiRE,-1],[v.ratllaN,1],[v.ratllaGira,1]])carrilSobreAcera(view,144430428,id,k,v.enF3)
 dibujaMediana(view)
 marca(v.ratllaN,-1.1,{a:862,b:772,trazo:1,paso:2});marca(v.ratllaN,2.75,{a:862,b:772,trazo:1,paso:2})
 marca(v.ratllaS,1.4,{a:775,b:866,trazo:1,paso:2});marca(v.ratllaS,-2.2,{a:775,b:866,trazo:1,paso:2})
 marca(v.camiR,2.9,{a:560,b:697});marca(v.camiR,-2.8,{a:560,b:697});marca(v.camiRE,-2.8,{a:697,b:731})
 // Fleming se estrecha con franjas blancas; en la rotonda, las gotas de cada entrada.
 cebreado(v.flemingR,4341,4366,2.6,4.6)
 const gota=(p,f)=>{
   for(let i=0;i<p.length;i++)linea(p[i],p[(i+1)%p.length],.14)
   const m=(a,b,t)=>a.map((q,i)=>q+(b[i]-q)*t)
   for(let i=1;i<f;i++)linea(m(p[0],p[1],i/f),m(p[0],p[2],Math.min(1,(i+.6)/f)),.28)
 }
 gota([[893.7,4281],[889.2,4297.6],[895,4295]],9);gota([[903.4,4335.4],[900,4323.4],[905,4320.8]],8)
 linea([871.5,4317.6],[881.8,4313.6]);linea([881.8,4313.6],[888.6,4321.4],.3)
 // El Serradal: eje y borde izquierdo continuos, y trazos anchos ante el arcén, uno cada 5,3 m.
 marca(v.serradalS,0,{a:3480,b:4566,paso:5,corta:1})
 marca(v.serradalS,-2.5,{a:3480,b:4566})
 for(const [a,b,d]of [[4566,4370,2.9],[4370,4170,3.2],[4170,3970,3.4],[3970,3700,3.6],[3700,3530,3.1]])marca(v.serradalS,d,{a,b,trazo:1.9,paso:5.3,w:.2})
 for(const z of [4115,4104.5,4099.5])barra(v.serradalS,z,-2.4,.2,.5)
 for(const z of [4139.5,4134.5,4124])barra(v.serradalS,z,.4,3.2,.5)
}
