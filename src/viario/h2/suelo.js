import {marcasLote} from '../marcas.js'
import {trazos,firmeSinAcera,amarillo} from '../trazos.js'
import {edge} from '../curbs.js'
import {centrados} from './ejes.js'
import {finales,moltaN,RESTO,parreta,ebre,ample,terrerola} from './secciones.js'

// En Montornés solo la Parreta lleva pintados el eje y los bordes. Las demás, asfalto
// entre bordillos, con el alto de Riu Ebre y el ceda de Ample al llegar a la avenida.
export function dibuja(view){
 if(!view.viario.runs.size)return
 marcasLote(view)
 firmeSinAcera(view)
 const {run,linea,marca,orilla,barra,treinta,alto,ceda}=trazos(view)
 // Cotas de la ortofoto, menos los 325,2 m de avenida que hay antes de este lote.
 marca(parreta,.1,{w:.11,b:278,a:0})
 for(const k of [-1,1])orilla(parreta,k,0,278,{sep:.25,w:.11})
 for(const s of [81.8,83,103.5,105])barra(parreta,s,.3,2.5,.4)
 for(const s of [171.8,173])barra(parreta,s,-2.5,-.1,.4)
 treinta(parreta,200.3,-1.3,true,4)
 alto(ebre,3.3,-3.4,-.2,true);marca(ebre,-.1,{w:.11,a:3.5,b:11.5})
 ceda(ample,402.6,1.2,4.4)
 // Las dos plazas reservadas de Terrerola, abiertas hacia el bordillo.
 for(const [a,b]of [[54,65],[74.5,79.7]]){
   const r=run(terrerola),p=(s,d)=>r.at(s,d),e=s=>edge(r,s,1)-.08
   linea(p(a,1.5),p(b,1.5),.13,amarillo);for(const s of [a,b])linea(p(s,1.5),p(s,e(s)),.13,amarillo)
 }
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
