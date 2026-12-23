// Firmes que se cortaban en la línea entre dos zonas. Todo está leído en la
// ortofoto PNOA de 2024-07, ±0,5 m. No cambia por dónde se circula.
import {gris} from '../viario/e1/suelo.js'
import {plataforma} from '../viario/trazos.js'

const pista=878923039,senda=827671953,parque=558248506,limite=1979.6
const tierra='#bab7ae'

// Parte de una línea al sur de un límite, con el punto exacto de corte.
const alSur=(p,z)=>{
 const q=p[0][1]<p.at(-1)[1]?p:p.slice().reverse(),i=q.findIndex(a=>a[1]>z)
 if(i<0)return []
 if(!i)return q
 const [a,b]=[q[i-1],q[i]],t=(z-a[1])/(b[1]-a[1])
 return [[a[0]+(b[0]-a[0])*t,z],...q.slice(i)]
}

// Glorieta de tierra compacta al sur del kart: anillo de 5,4 m y sus brazos.
const centro=[-1151.6,888.2]
const brazos=[
 [[-1162,901.5,5.5],[-1166,906,7.5],[-1173.6,914,7.6],[-1178.6,925,7.6]],
 [[-1141,901,5.5],[-1137,906,8],[-1128,912.5,7.8],[-1121.6,922.5,7.6],[-1121.6,945,7.6],[-1123.9,1002,7.6],[-1129.3,1079.8,7.6]],
 [[-1151.4,904.4,5],[-1141,907,7],[-1128,912.5,7.8]],
 [[-1137.2,891,5.5],[-1132.3,903.4,7],[-1127.5,912.5,7.8]]
]
function glorieta({gravel,height}){
 const en=(x,z,h)=>[x,height(x,z)+h,z],n=48
 const polar=(i,r)=>en(centro[0]+r*Math.cos(i*2*Math.PI/n),centro[1]+r*Math.sin(i*2*Math.PI/n),.03)
 for(let i=0;i<n;i++)for(const [a,b] of [[12.9,15.6],[15.6,19.4]])
   gravel.quad(polar(i,a),polar(i+1,a),polar(i+1,b),polar(i,b),tierra)
 brazos.forEach((p,j)=>{
   const lado=i=>{
     const [a,b]=[p[Math.max(0,i-1)],p[Math.min(p.length-1,i+1)]],l=Math.hypot(b[0]-a[0],b[1]-a[1])
     return [-(b[1]-a[1])/l*p[i][2]/2,(b[0]-a[0])/l*p[i][2]/2]
   }
   for(let i=1;i<p.length;i++){
     const u=lado(i-1),v=lado(i),n=Math.max(1,Math.ceil(Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])/2.5))
     const at=(k,s)=>{
       const t=k/n,f=c=>p[i-1][c]+(p[i][c]-p[i-1][c])*t+s*(u[c]+(v[c]-u[c])*t)
       return en(f(0),f(1),.034+j*.004)
     }
     for(let k=0;k<n;k++)for(const [a,b] of [[-1,0],[0,1]])gravel.quad(at(k,a),at(k+1,a),at(k+1,b),at(k,b),tierra)
   }
 })
}

// Explanada de asfalto entre Aquarama y el campo de fútbol. El borde norte se
// queda en el seto del juego, que está más al sur que el real.
// [X, metros al norte del eje, metros al sur]
const explanada=[[-985,2.2,2.2],[-968,4.2,5],[-945,5,6.4],[-922,5,6.4],[-900,5.2,6.6],[-880,5.4,8.4],[-850,6.4,7.8],[-810,9,8],[-775,9,7],[-743.4,2.4,2.4]]
function asfalto({asphalt,height},via){
 const eje=x=>{
   for(let i=1;i<via.length;i++)if(x<=via[i][0]){
     const [a,b]=[via[i-1],via[i]]
     return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])
   }
   return via.at(-1)[1]
 }
 // `plataforma` avanza por Z. Esta franja va por X, así que se le dan y se
 // recogen los puntos con los ejes cambiados.
 const giro={quad:(a,b,c,d,t)=>asphalt.quad(...[d,c,b,a].map(([z,y,x])=>[x,y,z]),t)}
 plataforma(explanada.map(([x,n,s])=>[x,eje(x)-n,eje(x)+s]),giro,(z,x)=>height(x,z),'#ffffff',.03)
}

export function sueloCosturas(view,roads){
 const via=id=>roads.find(r=>r.id===id)?.p
 // El camino y la senda de Ferrocarril siguen en asfalto gris hasta el final.
 for(const [id,w,canto] of [[pista,3.3,false],[senda,2.6,true]]){
   const p=via(id)
   if(p)gris(view,alSur(p,limite),w,canto)
 }
 glorieta(view)
 if(via(parque))asfalto(view,via(parque))
}
