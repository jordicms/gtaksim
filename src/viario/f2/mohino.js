import {trazos} from '../trazos.js'
import {mohinoA,mohinoB,mohinoC,mohinoD,mohinoE,mohinoF,mohinoG,mohinoOeste,alOeste,delOeste} from './secciones.js'

// Avinguda de Mohíno, leída en la ortofoto enderezada (±0,5 m) y en las fotos de la calle.
// Las cotas son X. El eje va hacia el oeste: +1 es el lado de las casas.
// Losa clara y rojiza a paños en la acera de las casas; en la del campo, hormigón.
export const losaMohino={color:'#cda294',ink:'#ece3d3',step:3.2,tramo:1.5,lado:1,izquierda:'#cfc9bc'}
export function losasMohino(runs){
 const pon=(id,datos)=>{if(runs.has(id))Object.assign(runs.get(id),datos)}
 for(const id of [mohinoA,mohinoB,mohinoC,mohinoD,mohinoE])pon(id,{tiles:losaMohino})
 for(const id of [mohinoF,mohinoG])pon(id,{tiles:{color:'#d3c4b3',ink:'#efe8da',step:5,tramo:1.5,lado:1,izquierda:'#cdc7b9',entre:[-616,-438]}})
 // Eje por tramos: en el cruce de X −118 lo sustituyen los carriles de giro.
 pon(mohinoA,{rayado:[[-73,-39]]})
 for(const id of [mohinoB,mohinoC,mohinoD])pon(id,{rayado:[]})
 pon(mohinoE,{rayado:[[-164,-357]]})
 pon(mohinoF,{rayado:[[-430,-476],[-477,-742.7,1]]})
 pon(mohinoG,{rayado:[[-742.9,-835,1]]})
 pon(mohinoOeste,{tiles:{color:'#cfc9bc',band:'#b98e80',lado:1,desde:1,franjas:[[.2,.85]]}})
}
// Asfalto entre los dos ramales de poniente, donde va el cebreado.
export function firmeRamales({viario:{runs},asphalt,height}){
 const [al,de]=[runs.get(alOeste),runs.get(delOeste)]
 if(!al||!de)return
 const en=([x,z])=>[x,height(x,z)+.01,z],borde=s=>{const q=de.project(...al.at(s));return [en(al.at(s,-2)),en(al.at(s,-Math.max(2,q.d-2)))]}
 for(let s=46;s<126;s+=4){const [a,b]=borde(s),[c,d]=borde(s+4);asphalt.quad(a,c,d,b,'#ffffff')}
}
export function pintaMohino(view){
 const {runs}=view.viario,{linea,marca,barra,rumbo,cebreado,banda}=trazos(view)
 if(runs.has(mohinoF)){
   // La raya blanca ancha que separa el carril bici verde.
   marca(mohinoF,-3.42,{a:-438,b:-742.8,w:.22});marca(mohinoG,-3.42,{a:-742.8,b:-829,w:.22})
   banda(mohinoF,1,-431,-742,{plaza:26});banda(mohinoG,1,-743.5,-826,{plaza:26})
   // Los remates cebreados de la fila en las bocas y los vados.
   for(const [id,a,b]of [[mohinoF,-494.8,-500.4],[mohinoF,-507.4,-511.6],[mohinoF,-607.6,-611],[mohinoG,-776.8,-781],[mohinoG,-786.6,-790],[mohinoG,-826,-829.4]])cebreado(id,a,b,3.7,5.2,{paso:1.1,sesgo:.8,w:.2})
 }
 if(runs.has(mohinoA)){
   banda(mohinoA,1,-44,-81);banda(mohinoA,-1,-41,-62)
   // Los dos carriles de giro del cruce de X −118.
   const vias=[mohinoA,mohinoB,mohinoC,mohinoD,mohinoE].map(id=>runs.get(id))
   const en=(x,d)=>{const r=vias.find(r=>x<=r.at(0)[0]+.01&&x>=r.at(r.length)[0]-.01);return r.at(r.chain(x),d)}
   const raya=(x,d,y,e)=>{const n=Math.ceil(Math.abs(y-x)/3);for(let i=0;i<n;i++)linea(en(x+(y-x)*i/n,d+(e-d)*i/n),en(x+(y-x)*(i+1)/n,d+(e-d)*(i+1)/n))}
   raya(-163.5,.1,-145,1);raya(-145,1,-125.5,1.7);raya(-163.5,-.1,-145,-.2);raya(-145,-.2,-133,-1.5);raya(-133,-1.5,-125.5,-1.5)
   raya(-111,-1.2,-87,-.9);raya(-87,-.9,-73,0)
   for(let x=-160;x<-147;x+=1.6)linea(en(x,-.1),en(x+.9,(x+163.5)*.055),.3)
   for(let x=-111;x<-74;x+=2)linea(en(x,1.7*Math.min(1,(-73-x)/14)),en(x+1,1.7*Math.min(1,(-74-x)/14)))
   barra(mohinoD,-125.3,-1.5,1.7);barra(mohinoB,-110.9,-1.2,1.7)
   rumbo(mohinoD,-137,3.4);rumbo(mohinoD,-138.5,-3.3,0,true);rumbo(mohinoB,-101,3.4);rumbo(mohinoB,-101,-3.2,0,true)
 }
 // El cebreado entre los dos ramales de poniente, que se cierra en punta hacia X −1010.
 const [al,de]=[runs.get(alOeste),runs.get(delOeste)]
 if(!al||!de)return
 const hueco=s=>-Math.max(2.05,de.project(...al.at(Math.min(al.length,s))).d-1.7)
 const x=s=>al.at(s)[0]
 cebreado(alOeste,x(50),x(116),-2,hueco,{paso:2,sesgo:1.6,w:.36})
 for(let s=50;s<116;s+=3){linea(al.at(s,-1.9),al.at(s+3,-1.9));linea(al.at(s,hueco(s)),al.at(s+3,hueco(s+3)))}
}
