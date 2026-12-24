import {trazado,perfil} from '../carretera/trazado.js'
import {eje,cota} from './trazas.js'
import {origen,lado,cotas} from './cotas-parreta.js'

// La autopista corta dos montes que el relieve general aplana para dejar suave la
// llanura: el de Termalisme (Z −960…−560), con trincheras de más de treinta metros,
// y el que baja al mar al norte de Z −2580. La rejilla de altitudes del juego sí
// los trae. Aquí se recuperan junto a la autopista, lejos de calles y casas.
const [a,b]=[eje.at(0),eje.at(40)],prolongado=trazado([[a[0]-(b[0]-a[0])*10,a[1]-(b[1]-a[1])*10],...eje.p]),N=400*Math.hypot(b[0]-a[0],b[1]-a[1])/40
const suave=(a,b)=>t=>{const f=Math.max(0,Math.min(1,(t-a)/(b-a)));return f*f*(3-2*f)}
const lejos=suave(200,95),termalisme=[suave(2140,2210),suave(2790,2700)]
// Al norte, solo por el lado del mar: por el otro va la N-340.
const norte=[suave(-320,-120),suave(430,320)],mar=suave(17,46),lejosN=suave(235,120)
const real=perfil([[0,77],[200,74.6],[400,69.8],[600,64.1]])
// Casillas de 20 m a menos de 235 m del eje: el resto de la ciudad no hace la cuenta.
const L=20,X0=-1660,Z0=-3300,NX=80,NZ=142,trama=new Uint8Array(NX*NZ)
for(let i=0;i<NX;i++)for(let j=0;j<NZ;j++){const z=Z0+(j+.5)*L;if((z< -2360||z> -1030)&&prolongado.project(X0+(i+.5)*L,z).d<250)trama[i+j*NX]=1}
export function conSierra(suelo,rejilla){
 const altura=base=>(x,z)=>{
   const h=base(x,z)
   const i=Math.floor((x-X0)/L),j=Math.floor((z-Z0)/L)
   if(i<0||j<0||i>=NX||j>=NZ||!trama[i+j*NX])return h
   const {d,s:t,lado}=prolongado.project(x,z),s=t-N
   if(d>=235)return h
   const f=z> -1010?lejos(d)*termalisme[0](s)*termalisme[1](s):lado<0?mar(d)*lejosN(d)*norte[0](s)*norte[1](s):0
   return f?h+(rejilla(x,z)+(z> -1010?0:cota(Math.max(0,s))-real(Math.max(0,s)))-h)*f:h
 }
 return Object.assign(altura(suelo),suelo,suelo.lecho&&{lecho:altura(suelo.lecho)})
}

// Al norte de Z 2650, entre Montornés y la autopista, la rejilla de altitudes deja las
// casas de la Parreta entre ocho metros por encima y once por debajo de su sitio. Se le
// suma lo que falta, leído del IGN cada 40 m, y se funde con lo de alrededor en los bordes.
const [PX,PZ]=origen,filas=cotas.length,columnas=cotas[0].length
const oeste=suave(-2715,-2640),este=suave(-2165,-2235),arriba=suave(2240,2345),debajo=suave(2745,2640)
const cubica=(a,b,c,d,t)=>b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)))
const celda=(i,j)=>cotas[Math.max(0,Math.min(filas-1,j))][Math.max(0,Math.min(columnas-1,i))]/10
export const enParreta=(x,z)=>x>-2715&&x<-2165&&z>2240&&z<2745
export function faltaParreta(x,z){
 if(!enParreta(x,z))return 0
 const u=(x-PX)/lado,v=(z-PZ)/lado,i=Math.floor(u),j=Math.floor(v),fila=k=>cubica(celda(i-1,k),celda(i,k),celda(i+1,k),celda(i+2,k),u-i)
 return oeste(x)*este(x)*arriba(z)*debajo(z)*cubica(fila(j-1),fila(j),fila(j+1),fila(j+2),v-j)
}
export const conParreta=suelo=>Object.assign((x,z)=>suelo(x,z)+faltaParreta(x,z),suelo,suelo.lecho&&{lecho:(x,z)=>suelo.lecho(x,z)+faltaParreta(x,z)})
