import {box} from '../art.js'
// Escuela infantil Tasio (finca 3943): valla de tablas de cuatro colores sobre dos barras
// blancas, según la foto del Catastro. Rodea el patio arbolado del sur. La acera y la
// llegada al porche quedan libres. El choque lo pone el cierre de ./vallas.js.
export const vallaEscuela=[[-1006.7,2557.6],[-1013.2,2581.3],[-1009.5,2588],[-1000.4,2590.7]]
const colores=['#c93a3f','#e8b32c','#2f64b0','#4a9b54'],blanco='#f4f3ee'
export function tablas({batch,height}){
 let n=0
 for(let i=1;i<vallaEscuela.length;i++){
   const [a,b]=[vallaEscuela[i-1],vallaEscuela[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/l,(b[1]-a[1])/l],g=Math.atan2(u[0],u[1])
   const pon=(c,s,y,w,h,L,d=0)=>{const x=a[0]+u[0]*s+u[1]*d,z=a[1]+u[1]*s-u[0]*d;batch.add(box,c,x,height(x,z)+y,z,w,h,L,g)}
   const k=Math.ceil(l/2.4)
   for(let j=0;j<=k;j++)pon(blanco,j*l/k,.52,.07,1.04,.07)
   for(let j=0;j<k;j++)for(const y of [.34,.78])pon(blanco,(j+.5)*l/k,y,.045,.05,l/k)
   const t=Math.floor(l/.3)
   for(let j=0;j<t;j++,n++)pon(colores[n%4],(j+.5)*l/t,.56,.022,.84,.17,-.04)
 }
}
