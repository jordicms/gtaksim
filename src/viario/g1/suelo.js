import {marcasLote} from '../marcas.js'
import {trazos,firmeSinAcera} from '../trazos.js'
import {dibujaGlorietas,dibujaIsletas} from '../glorieta.js'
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
 const {marca,ceda}=trazos(view)
 const linea=(p,q,w=.12)=>strip(paint,p,q,w,0,.041,'#f4f1e4')
 marca(v.desert,0,{w:.1,trazo:2,paso:5.5});marca(v.oeste,0,{w:.1,trazo:2,paso:5.5})
 marca(v.subida,0,{w:.1});marca(v.acceso1,0,{w:.1,a:4.5,b:25})
 for(const k of [-1,1])for(const id of [v.desert,v.oeste])marca(id,k*3.5,{w:.12})
 for(const [id,s]of v.resaltos)for(const d of [-.42,.42]){
   const r=view.viario.runs.get(id)
   linea(r.at(s+d,.2-v.bordillo(id,-1,s)),r.at(s+d,v.bordillo(id,1,s)-.2),.24)
 }
 // Cedas de las tres entradas y cebreado de la isleta del oeste.
 ceda(v.acceso1,2.4,-2.7,-.2,true);ceda(v.desertSale,6.4,.2,2.9,true);ceda(v.oesteEntra,16.5,-1.6,1.7)
 for(const t of [.18,.42,.66,.88])linea(lado([-1670,683],[-1675.6,690],t),lado([-1668,684.6],[-1674.6,690],t),.45)
}
