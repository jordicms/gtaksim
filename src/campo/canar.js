import {segment} from '../geo.js'

// Cañares de la marjal, entre Murillo, Balaguer y Zucaina. Manchas leídas en la ortofoto del
// PNOA (±2 m); el alto de las cañas es el que se ve en la calle, estimado.
export const manchas=[
 [[-120.8,3692.2],[-61.1,3645.9],[-1.4,3588.2],[30.4,3626.7],[64.1,3665.2],[30.4,3718.2],[-32.2,3766.3],[-85.2,3798.1],[-97.7,3780.8]],
 [[-3.3,3833.7],[83.3,3763.4],[94.9,3792.3],[73.7,3824.1],[40,3853],[73.7,3862.6],[54.5,3925.2],[25.6,3963.7],[-3.3,3992.6],[-17.8,4002.2],[-65.9,3872.2],[-70.7,3840.5],[-32.2,3828.9]],
 [[-17.8,4002.2],[1.5,4021.5],[20.8,4079.3],[35.2,4127.4],[30.4,4160.2],[23.6,4156.3],[-17.8,4021.5]],
 [[-191.1,3660.4],[-143,3679.6],[-109.2,3766.3],[-181.5,3824.1],[-205.6,3828.9],[-195.9,3732.6]],
 [[-273,3877.1],[-75.5,3872.2],[-65.9,3901.1],[-109.2,3891.5],[-176.7,3896.3],[-244.1,3910.8]],
 [[-191.1,4093.7],[-32.2,3983],[-17.8,4035.9],[-176.7,4139]]
]
const LADO=180,azar=(a,b,c=0)=>{const s=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;return s-Math.floor(s)}
const cajas=manchas.map(p=>{const x=p.map(q=>q[0]),z=p.map(q=>q[1]);return [Math.min(...x),Math.max(...x),Math.min(...z),Math.max(...z)]})
const dentro=(p,x,z)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[e,f]=p[j];if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c}return c}
const mancha=(x,z)=>manchas.findIndex((p,i)=>{const [a,b,c,d]=cajas[i];return x>=a&&x<=b&&z>=c&&z<=d&&dentro(p,x,z)})
export const enCanar=(x,z)=>mancha(x,z)>=0
const orilla=(p,x,z)=>{let d=1e9;for(let i=0;i<p.length;i++)d=Math.min(d,segment(x,z,p[i],p[(i+1)%p.length]).d);return d}

// Espeso en los diez metros de fuera, que es lo que se ve, y más claro por dentro.
const PASO=2.5,ORILLA=7
export function canar(cx,cz,small=false){
 const cerca=manchas.filter((_,i)=>{const [a,b,c,d]=cajas[i];return b>cx&&a<cx+LADO&&d>cz&&c<cz+LADO})
 if(!cerca.length)return null
 const plantas=[],paso=small?PASO*1.45:PASO
 for(let i=Math.ceil(cx/paso);i*paso<cx+LADO;i++)for(let j=Math.ceil(cz/paso);j*paso<cz+LADO;j++){
   const w=azar(i,j),x=i*paso+(azar(i,j,1)-.5)*1.5,z=j*paso+(azar(i,j,2)-.5)*1.5
   if(x<cx||x>=cx+LADO||z<cz||z>=cz+LADO)continue
   const p=cerca.find(q=>dentro(q,x,z))
   if(!p)continue
   const d=orilla(p,x,z)
   if(w>(d<ORILLA?.93:.14))continue
   plantas.push({x,z,kind:'cana',r:.9,h:(d<1.5?2.3:2.9)+1.2*azar(i,j,3),width:d<ORILLA?1.25+.25*w:2})
 }
 // La tierra de debajo, en sombra y con hoja seca.
 function pinta(ctx){
   for(const p of cerca){
     ctx.fillStyle='#75734ad0';ctx.beginPath();for(const q of p)ctx.lineTo(...q);ctx.closePath();ctx.fill()
     ctx.strokeStyle='#8a86588a';ctx.lineWidth=3;ctx.stroke()
   }
 }
 return {plantas,pinta}
}
