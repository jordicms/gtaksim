import {trazos,blanco,amarillo} from './trazos.js'
import {edge} from './curbs.js'
import {dibujaIsletas} from './glorieta.js'
import {carrilClot,ensancheClot} from './c1/secciones.js'

// Pintura de las calles del casco, vista en las fotos de 2023 y 2024. Cada vía se
// pinta en el lote que la dibuja. La coordenada es la larga de la vía.
const clot=71810138,antoni=23912427,baix=468723581,estacio=23920891,dolors=23976870,jaume=467794296,cruce=169409385

// Carrer del Clot: doble raya blanca junto a la acera y, contra el aparcamiento,
// una isleta de pintura verdosa entre dos filas de bordillos blancos y negros.
function pintaClot({run,linea},{strip,asphalt,paint}){
 const r=run(clot),n=Math.ceil(r.length/1.1),d=-r.w/2
 for(let i=0;i<n;i++){
   const s=i*r.length/n,t=(i+1)*r.length/n,m=(s+t)/2
   if(r.marks.some(q=>Math.abs(q.s-m)<3)||r.openings.some(o=>m>o.lo-.4&&m<o.hi+.4))continue
   for(const e of [.24,.46])linea(r.at(s,r.w/2-e),r.at(t,r.w/2-e),.1)
 }
 for(let i=0;i<n;i++){
   const s=i*r.length/n,t=(i+1)*r.length/n,m=(s+t)/2,p=(q,e)=>r.at(q,d+e)
   strip(asphalt,p(s,-2.9),p(t,-2.9),5.8,0,.05,'#ffffff',.02)
   if(r.marks.some(q=>Math.abs(q.s-m)<3)||r.openings.some(o=>o.k<=0&&m>o.lo&&m<o.hi))continue
   // Frente al parque no hay isleta: una raya separa la calzada del aparcamiento.
   if(r.at(m,0)[1]<-395){linea(p(s,-.15),p(t,-.15),.12,blanco,.06);continue}
   strip(paint,p(s,-.75),p(t,-.75),.9,0,.062,'#aaa78c',.01)
   for(const e of [-.2,-1.3])linea(p(s,e),p(s+(t-s)*.97,e),.2,i%2?'#f1efe4':'#3b3d3c',.07)
 }
 // Frente al parque la calzada se ensancha (./c1/secciones.js) y lleva un carril bici
 // de doble sentido: verde hasta Violant, dos filas de cuadros en el cruce y asfalto.
 const carril=(s,t)=>{const m=(s+t)/2,z=r.at(m,0)[1];return z<=carrilClot[0]&&z>=carrilClot[1]&&edge(r,m,1)>r.w/2+2.4}
 for(let i=0;i<n;i++){
   const s=i*r.length/n,t=(i+1)*r.length/n,m=(s+t)/2,e=r.w/2+.15,f=r.w/2+ensancheClot-.15
   if(!carril(s,t)||r.marks.some(q=>Math.abs(q.s-m)<2.6))continue
   if(r.openings.some(o=>o.k>=0&&m>o.lo-.4&&m<o.hi+.4)){for(const d of [e,f])linea(r.at(s+.25,d),r.at(s+.75,d),.5,blanco,.05);continue}
   if(r.at(m,0)[1]>-448)strip(paint,r.at(s,(e+f)/2),r.at(t,(e+f)/2),f-e,0,.036,'#93b58f',.01)
   linea(r.at(s,f),r.at(t,f),.1,blanco,.05)
   if(i%2)linea(r.at(s,(e+f)/2),r.at(t,(e+f)/2),.1,blanco,.05)
 }
}
// Isletas de la fila de coches al sur del Raïm: una con un arbusto y otra pelada. Van
// contra el bordillo; en la calle, más ancha, quedan un metro más hacia el eje.
export function isletasAntoni({runs}){
 const r=runs.get(antoni)
 if(!r||r.length<72)return []
 const planta=(s,d)=>{const [x,z]=r.at(s,d);return ['seto',x,z,.9,s]}
 return [-1,1].map(k=>({p:[[67.1,1.6],[69,1.6],[69.5,2.46],[66.6,2.46]].map(([s,d])=>r.at(s,k*d)),alto:.13,relleno:k<0?'#8a7658':'#c3bcae',...k<0&&{plantas:[planta(67.6,-2),planta(68.5,-2.05)]}}))
}
// Cristóbal Colón va por su plano antiguo: la raya amarilla del vado de los impares.
export function rayaColon({strip,paint},[a,b],ancho){
 const l=Math.hypot(b[0]-a[0],b[1]-a[1]),lo=Math.max(-846,Math.min(a[0],b[0])),hi=Math.min(-826,Math.max(a[0],b[0]))
 const p=x=>[x-ancho*(b[1]-a[1])/l,a[1]+(x-a[0])/(b[0]-a[0])*(b[1]-a[1])+ancho*(b[0]-a[0])/l]
 for(let x=lo;x<hi-.1;x+=2.5)strip(paint,p(x),p(Math.min(hi,x+2.5)),.12,0,.045,amarillo)
}
// Passeig de Pérez Bayer: losa clara con una cuadrícula de bandas grises.
export const losasBayer=plan=>{
 const r=plan.runs.get(316359130)
 if(r)r.tiles={color:'#d6d0c4',ink:'#8b8d8e',band:'#8b8d8e',step:5.8,tramo:.55,desde:3,franjas:[[.27,.35],[.7,.78]]}
}
export function marcasCasco(view){
 const {viario:v}=view,tiene=id=>v.runs.has(id),t=trazos(view)
 const orilla=(id,k,a,b)=>{const r=v.runs.get(id);t.marca(id,k*(edge(r,(r.chain(a)+r.chain(b))/2,k)-.2),{a,b,corta:k,c:amarillo})}
 if(tiene(clot))pintaClot(t,view)
 // Gran Avinguda Jaume I ante l'Alameda: doble raya, un carril por sentido, el hueco
 // de aparcar a cada lado y la flecha de quien baja, de frente y a la izquierda.
 if(tiene(jaume)){
   for(const d of [-.13,.13])t.marca(jaume,d,{w:.1})
   for(const d of [-3.4,3.4])t.marca(jaume,d,{trazo:1.9,paso:3.8,w:.1})
   for(const giro of [0,-1])t.rumbo(jaume,-468,-1.7,giro,true)
   const z=[-459,-447],r=v.runs.get(jaume),[fin,inicio]=z.map(q=>r.chain(q)),fondo=s=>-3.4-1.3*Math.max(0,Math.min(1,(s-inicio)/(fin-inicio)))
   t.cebreado(jaume,z[0],z[1],-3.4,fondo,{paso:1.7})
 }
 // Más al sur la doble raya no se corta en el cruce de z 143.
 if(tiene(cruce))for(const d of [-.13,.13]){t.marca(cruce,d,{w:.1});t.marca(169409386,d,{w:.1,a:125.8,b:117})}
 // Sant Antoni: la orilla de los vados en amarillo y, al llegar a Sant Tomàs, dos
 // carriles con sus flechas.
 if(tiene(antoni)){
   t.zigzag(antoni,-1019,-1004,1,2.2)
   orilla(antoni,1,-1021,-1003);orilla(antoni,1,-992.2,-976)
   if(view.batch&&view.viario.runs.get(antoni))dibujaIsletas(isletasAntoni(v),view)
 }
 if(tiene(baix)){
   t.marca(baix,0,{a:-931,b:-899.6})
   for(const x of [-922,-903.5]){t.rumbo(baix,x,-1.25);t.rumbo(baix,x,1.25,1)}
   orilla(baix,1,-928,-899.6)
 }
 // Plaça de l'Estació: cuadro amarillo con aspa a la entrada.
 if(tiene(estacio)&&v.runs.get(estacio).p.some(p=>p[1]>-150))t.aspa(estacio,-158.4,-153.4,-6,-2)
 if(tiene(dolors)&&v.runs.get(dolors).p.some(p=>p[1]<-60)){const r=v.runs.get(dolors),s=r.chain(-39.6);t.linea(r.at(s,-1.4),r.at(s,1.4),.4,blanco,.075)}
}
