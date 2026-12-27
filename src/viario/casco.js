import {trazos,blanco,amarillo} from './trazos.js'
import {edge,outer} from './curbs.js'

// Pintura de las calles del casco, vista en las fotos de 2023 y 2024. Cada vía se
// pinta en el lote que la dibuja. La coordenada es la larga de la vía.
const clot=71810138,antoni=23912427,baix=468723581,estacio=23920891,dolors=23976870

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
 // Frente al parque la acera lleva un carril bici de asfalto, de doble sentido. El
 // arranque y el final son estimados: en la foto sigue por los dos extremos.
 for(let i=0;i<n;i++){
   const s=i*r.length/n,t=(i+1)*r.length/n,m=(s+t)/2,z=r.at(m,0)[1],e=r.w/2+.25
   if(z>-402||z<-468||outer(r,m,1)<e+3.2||r.marks.some(q=>Math.abs(q.s-m)<3.4)||r.openings.some(o=>o.k>=0&&m>o.lo-.4&&m<o.hi+.4))continue
   strip(asphalt,r.at(s,e+1.3),r.at(t,e+1.3),2.6,0,.128,'#ffffff',.02)
   for(const d of [.12,2.48])linea(r.at(s,e+d),r.at(t,e+d),.1,blanco,.146)
   if(i%2)linea(r.at(s,e+1.3),r.at(t,e+1.3),.1,blanco,.146)
 }
}
// Cristóbal Colón va por su plano antiguo: la raya amarilla del vado de los impares.
export function rayaColon({strip,paint},[a,b],ancho){
 const l=Math.hypot(b[0]-a[0],b[1]-a[1]),lo=Math.max(-846,Math.min(a[0],b[0])),hi=Math.min(-826,Math.max(a[0],b[0]))
 const p=x=>[x-ancho*(b[1]-a[1])/l,a[1]+(x-a[0])/(b[0]-a[0])*(b[1]-a[1])+ancho*(b[0]-a[0])/l]
 for(let x=lo;x<hi-.1;x+=2.5)strip(paint,p(x),p(Math.min(hi,x+2.5)),.12,0,.045,amarillo)
}
export function marcasCasco(view){
 const {viario:v}=view,tiene=id=>v.runs.has(id),t=trazos(view)
 const orilla=(id,k,a,b)=>{const r=v.runs.get(id);t.marca(id,k*(edge(r,(r.chain(a)+r.chain(b))/2,k)-.2),{a,b,corta:k,c:amarillo})}
 if(tiene(clot))pintaClot(t,view)
 // Sant Antoni: la orilla de los vados en amarillo y, al llegar a Sant Tomàs, dos
 // carriles con sus flechas.
 if(tiene(antoni)){
   t.zigzag(antoni,-1019,-1004,1,2.2)
   orilla(antoni,1,-1021,-1003);orilla(antoni,1,-994,-976)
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
