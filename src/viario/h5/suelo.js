import {marcasLote} from '../marcas.js'
import {trazos,firmeSinAcera} from '../trazos.js'
import {redondas,parretaO,palmes,pobla,sureres,carrasca} from './secciones.js'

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
 // La Parreta lleva eje y bordes pintados, bandas y el 40 de bajada; Les Palmes, solo
 // el 30. Las cotas de la ortofoto, menos lo que mide cada vía antes de este lote.
 const {marca,orilla,barra,treinta,alto}=trazos(view)
 marca(parretaO,.1,{w:.11})
 for(const k of [-1,1])orilla(parretaO,k,0,203.9,{sep:.25,w:.11})
 for(const s of [68.3,69.9,96.2,97.7])barra(parretaO,s,-1.8,-.1,.4)
 treinta(parretaO,102.4,-1,true,4)
 for(const [s,d]of [[38.8,-.3],[367.8,1.8],[437.8,.3],[611.8,1.1]])treinta(palmes,s,d)
 alto(pobla,5,-3,-.2,true)
 // Raya del borde, amarillenta en les Sureres y blanca junto a la tierra de Carrasca.
 orilla(sureres,1,282,398,{sep:.3,w:.13,c:'#e2d9a8'});orilla(carrasca,1,340,449,{sep:.2,w:.11})
}
