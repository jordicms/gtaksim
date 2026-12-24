import {marcasLote} from '../marcas.js'
import {trazos,firmeSinAcera} from '../trazos.js'
import {redondas,parretaO} from './secciones.js'

export function dibuja(view){
 if(!view.viario.runs.size)return
 marcasLote(view)
 firmeSinAcera(view)
 // Asfalto de las glorietas del final, en anillos para seguir la ladera.
 const {asphalt,height}=view,en=(x,z,r,a)=>{const p=[x+Math.cos(a)*r,z+Math.sin(a)*r];return [p[0],height(...p)+.012,p[1]]}
 for(const [,x,z,radio]of redondas)for(let i=0;i<4;i++)for(let j=0;j<20;j++){
   const [r,q]=[radio*i/4,radio*(i+1)/4],[a,b]=[j,j+1].map(n=>n*Math.PI/10)
   asphalt.quad(en(x,z,r,b),en(x,z,q,b),en(x,z,q,a),en(x,z,r,a),'#f4f3f0')
 }
 // Solo la Parreta lleva pintado el eje.
 const {marca}=trazos(view)
 marca(parretaO,.1,{w:.11,trazo:3,paso:8})
}
