import {marcasLote} from '../marcas.js'
import {firmeSinAcera} from '../trazos.js'
import {edge} from '../curbs.js'
import {centrados} from './ejes.js'
import {finales,moltaN,RESTO} from './secciones.js'

// Ninguna calle de Montornés lleva pintado el eje: solo asfalto entre bordillos.
export function dibuja(view){
 if(!view.viario.runs.size)return
 marcasLote(view)
 firmeSinAcera(view)
 // El asfalto del fondo de saco, desde donde acaba el eje hasta la tapia.
 const {asphalt,height,viario:{runs}}=view
 for(const id of finales){
   const r=runs.get(id)
   if(!r)continue
   const s=id===moltaN?r.length:0,d=s?1:-1,[a,b]=[r.at(s),centrados.get(id).at(s?-1:0)],[u,v]=[r.at(s,1),r.at(s,-1)].map(p=>p.map((q,i)=>q-a[i]))
   const punto=(t,k)=>{const w=k>0?u:v,e=edge(r,s,k),[x,z]=[0,1].map(i=>a[i]+(b[i]-a[i])*t+w[i]*e);return [x,height(x,z)+.02,z]}
   const cara=[punto(0,1),punto(1,1),punto(1,-1),punto(0,-1)]
   asphalt.quad(...(d>0?cara:cara.reverse()),'#f4f3f0')
 }
}
