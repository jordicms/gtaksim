import {marcasLote} from '../marcas.js'
import {trazos,firmeSinAcera,plataforma} from '../trazos.js'
import {terrers,terrersOeste,vallet,faro,jaumeNorte,jaume,jaumeSur,vives,ferro} from './secciones.js'

export function dibuja(view){
 const {viario:v}=view
 if(!v.runs.get(terrers))return
 marcasLote(view)
 firmeSinAcera(view)
 const {run,marca,barra,rumbo,alto,zigzag}=trazos(view)
 for(const id of [jaumeNorte,jaume,jaumeSur])for(const d of [-.13,.13])marca(id,d,{w:.1})
 // Líneas amarillas de los vados de la avenida.
 zigzag(jaume,1174.5,1165.5,-3.3,-4.3);zigzag(jaume,1152,1142,-3.3,-4.3)
 zigzag(jaume,1174.5,1167.5,3.3,4.3);zigzag(jaume,1157.5,1147.5,3.3,4.3)
 rumbo(jaume,1190,1.6);rumbo(jaume,1190,-1.6,0,true)
 // Els Terrers: fila aparcada al norte y STOP al llegar a la avenida.
 marca(terrers,1.25,{a:-158.5,b:-300,trazo:1.8,paso:3.6})
 marca(terrers,1.25,{a:-323.5,b:-355.5,trazo:1.8,paso:3.6})
 alto(terrers,-400.5,-2.2,3)
 rumbo(terrers,-190,-.55);rumbo(terrers,-315,-.55)
 barra(terrersOeste,-416.5,-3,3.6,.36);rumbo(terrersOeste,-428,1.2)
 marca(vives,.6,{a:1138,b:1151.5,trazo:1.8,paso:3.6})
 // Calles residenciales: canto claro entre el asfalto y la losa.
 for(const id of [vallet,faro])for(const k of [-1,1])
   marca(id,k<0&&id===faro?-1.72:k*(run(id).w/2-.06),{w:.12,c:'#d9cdbd',a:id===faro?-164:-160,b:-402})
 adoquin(view,run(vallet),-160,-403,-1.25,1.25,'#8f9293')
 adoquin(view,run(faro),-164,-404,-1.8,1.2,'#a9a69d')
 barra(faro,-162.5,-1.7,1.15,.36)
 rumbo(vallet,-190,0);rumbo(faro,-190,-.3)
 cicloFerrocarril(view,run(ferro))
 marca(ferro,1.75,{a:1218,b:1080,trazo:1.8,paso:3.8})
}

// Senda gris a poniente. Hasta Z 1218 la separa una banda clara que entra un
// metro en la calzada, y al sur se aparta. En Z 1080 llega al ancho de D2.
function cicloFerrocarril({asphalt,paving,paint,height},r){
 const bandas=[[1080,-3.7,-1.6,-.95],[1100,-3.6,-1.45,-.8],[1212,-3.6,-1.4,-.7],[1226,-4.9,-2.25,-1.9],[1260,-5,-2.25,-1.9]]
 const en=z=>{
   const i=Math.max(1,bandas.findIndex(b=>b[0]>=z)),p=bandas[i-1],q=bandas[i],t=(z-p[0])/(q[0]-p[0])
   return p.map((n,j)=>n+(q[j]-n)*t).slice(1).map(d=>r.at(r.chain(z),d)[0])
 }
 const filas=[]
 for(let z=1080;z<=1260;z+=4)filas.push(z)
 plataforma(filas.map(z=>{const [a,b]=en(z);return [z,a,b]}),asphalt,height,'#ffffff',.03)
 plataforma(filas.map(z=>{const [,b,c]=en(z);return [z,b,c]}),paving,height,'#e2ded2',.05)
 plataforma(filas.map(z=>{const [a]=en(z);return [z,a-.12,a]}),paint,height,'#e6e1cf',.04)
}

// Calzada de adoquín gris sobre el firme, entre las dos aceras a ras.
function adoquin({paving,height},r,desde,hasta,izq,der,color){
 const en=(s,d)=>{const [x,z]=r.at(s,d);return [x,height(x,z)+.03,z]}
 const [a,b]=[r.chain(desde),r.chain(hasta)].sort((x,y)=>x-y),n=Math.ceil((b-a)/2)
 for(let i=0;i<n;i++){
   const [s,t]=[a+(b-a)*i/n,a+(b-a)*(i+1)/n]
   paving.quad(en(s,izq),en(t,izq),en(t,der),en(s,der),color)
 }
}
