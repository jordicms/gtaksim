import {marcasLote} from '../marcas.js'
import {trazos,firmeSinAcera} from '../trazos.js'
import {dibujaGlorietas,dibujaIsletas} from '../glorieta.js'
import {banda} from '../h3/suelo.js'
import {vista,cierraObra} from '../carretera/vista.js'
import {bionda} from '../carretera/barreras.js'
import {molino} from '../../campo/cunetas.js'
import {box} from '../../art.js'
import {edge} from '../curbs.js'
import * as v from './secciones.js'

export function dibuja(view){
 if(!view.viario.runs.size)return
 marcasLote(view)
 firmeSinAcera(view)
 const {asphalt,height,strip,paint}=view
 // Asfalto entre los ramales, por debajo de la mediana y de la isleta pintada.
 const en=([x,z])=>[x,height(x,z)+.008,z],lado=(a,b,t)=>a.map((q,i)=>q+(b[i]-q)*t)
 for(const [a,b,c,d]of v.explanadas)for(let i=0;i<8;i++)for(let j=0;j<8;j++){
   const p=(m,n)=>en(lado(lado(a,b,m/8),lado(d,c,m/8),n/8))
   asphalt.quad(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),'#ffffff')
 }
 for(const [w,p]of v.paseo)for(let i=1;i<p.length;i++)strip(asphalt,p[i-1],p[i],w,0,.03,'#ffffff')
 dibujaGlorietas(v.glorietas,view);dibujaIsletas(v.islas,view);dibujaIsletas(v.isletas,view)
 const {marca,ceda,orilla}=trazos(view)
 const linea=(p,q,w=.12)=>strip(paint,p,q,w,0,.041,'#f4f1e4')
 marca(v.desert,0,{w:.1,trazo:2,paso:5.5});marca(v.oeste,0,{w:.1,trazo:2,paso:5.5})
 marca(v.subida,0,{w:.1});marca(v.acceso1,0,{w:.1,a:4.5,b:25})
 for(const k of [-1,1])for(const id of [v.desert,v.oeste])marca(id,k*3.5,{w:.12})
 for(const [id,s]of v.resaltos)for(const d of [-.42,.42]){
   const r=view.viario.runs.get(id)
   linea(r.at(s+d,.2-v.bordillo(id,-1,s)),r.at(s+d,v.bordillo(id,1,s)-.2),.24)
 }
 // La entrada de Montemolino, con el asfalto nuevo hasta Alfons XIII: eje, orillas y la raya
 // a trazos de las dos bocas. Más arriba la avenida no lleva pintura.
 banda(view,asphalt,[v.avenida,0,77,0,5.2,'#8b8b88'],.02)
 for(const [a,b,trazo]of [[1,15,2],[15,68,0],[68,95,2]])marca(v.avenida,0,{w:.1,a,b,...trazo&&{trazo,paso:4.5}})
 for(const k of [-1,1])orilla(v.avenida,k,3,77,{sep:.3,w:.1})
 for(const [id,s]of [[v.avenida,77.5],[v.alfons,3.6]]){
   const r=view.viario.runs.get(id),m=edge(r,s,1)-.4
   for(let d=.3-edge(r,s,-1);d<m;d+=.9)linea(r.at(s,d),r.at(s,Math.min(m,d+.5)),.3)
 }
 // Mojones blancos y quitamiedos del lado del valle.
 const n=vista(view),[e,desde,hasta,d]=molino()
 bionda(n,e,{desde,hasta,d,mira:-1,paso:3});cierraObra(view,n.obra)
 for(let s=33;s<54;s+=2.3){const [x,y,z]=n.en(e.at(s,3.1));view.batch.add(box,'#e9e6dc',x,y+.18,z,.24,.44,.34,-e.angle(s))}
 // Cedas de las tres entradas y cebreado de la isleta del oeste.
 ceda(v.acceso1,2.4,-2.7,-.2,true);ceda(v.desertSale,6.4,.2,2.9,true);ceda(v.oesteEntra,16.5,-1.6,1.7)
 for(const t of [.18,.42,.66,.88])linea(lado([-1670,683],[-1675.6,690],t),lado([-1668,684.6],[-1674.6,690],t),.45)
}
