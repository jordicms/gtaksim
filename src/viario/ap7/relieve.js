import {trazado,perfil} from '../carretera/trazado.js'
import {eje,cota} from './trazas.js'
import {origen,lado,cotas} from './cotas-parreta.js'

// La autopista corta dos montes que el relieve general aplana para dejar suave la
// llanura: el de Termalisme (Z −1180…−560), con trincheras de más de treinta metros,
// y el que baja al mar al norte de Z −2580. La rejilla de altitudes del juego sí
// los trae. Aquí se recuperan junto a la autopista, lejos de calles y casas.
const [a,b]=[eje.at(0),eje.at(40)],prolongado=trazado([[a[0]-(b[0]-a[0])*10,a[1]-(b[1]-a[1])*10],...eje.p]),N=400*Math.hypot(b[0]-a[0],b[1]-a[1])/40
const suave=(a,b)=>t=>{const f=Math.max(0,Math.min(1,(t-a)/(b-a)));return f*f*(3-2*f)}
const lejos=suave(200,95),termalisme=[suave(1975,2110),suave(2790,2700)]
// Al norte, solo por el lado del mar: por el otro va la N-340.
const norte=[suave(-320,-120),suave(430,320)],mar=suave(17,46),lejosN=suave(235,120)
const real=perfil([[0,77],[200,74.6],[400,69.8],[600,64.1]])
// Casillas de 20 m a menos de 235 m del eje: el resto de la ciudad no hace la cuenta.
const L=20,X0=-2060,Z0=-3300,NX=100,NZ=142,trama=new Uint8Array(NX*NZ)
for(let i=0;i<NX;i++)for(let j=0;j<NZ;j++){const z=Z0+(j+.5)*L;if((z< -2360||z> -1270)&&prolongado.project(X0+(i+.5)*L,z).d<250)trama[i+j*NX]=1}
// El mismo monte llega hasta la N-340 frente al hospital: cien metros a doscientos de la
// carretera, según el MDT del IGN. El relieve suave lo dejaba en cuarenta. La carretera pasa
// en trinchera: el monte arranca a nueve metros del eje, salvo en la gasolinera.
const N340=[[-1104.1,-757],[-1102.6,-735],[-1096,-636],[-1093.9,-611],[-1090.3,-567],[-1085,-471],[-1086,-442],[-1090,-382],[-1098,-329],[-1107,-288]]
export const ejeN340=z=>{
 let i=1;while(i<N340.length-1&&z>N340[i][1])i++
 const [a,b]=[N340[i-1],N340[i]];return a[0]+(b[0]-a[0])*Math.max(0,Math.min(1,(z-a[1])/(b[1]-a[1])))
}
const pie=suave(-1118,-1172),corte=suave(9,24),surtidor=[suave(-625,-590),suave(-440,-465)]
const poniente=suave(-1640,-1560),alNorte=suave(-860,-790),alSur=suave(-300,-360)
const hospital=(x,z)=>{
 if(x< -1640||x> -1085||z< -860||z> -300)return 0
 const g=surtidor[0](z)*surtidor[1](z),libre=corte(ejeN340(z)-x)
 return (libre+(Math.min(libre,pie(x))-libre)*g)*poniente(x)*alNorte(z)*alSur(z)
}
// Tozal del Castell, al otro lado de la carretera: cotas del MDT cada diez metros por veinte.
const tozal=[[32,31,28,25,23,21],[35,37,36,33,27,24],[39,41,42,41,33,28],[38,43,44,41,36,31],[37,39,40,38,33,29],[31,33,34,29,25,24]]
const cara=suave(9,14),levante=suave(-1034,-1050),puntas=[suave(-414,-396),suave(-286,-304)]
const conTozal=(h,x,z)=>{
 if(x< -1105||x> -1034||z< -414||z> -286)return h
 const u=Math.max(0,Math.min(4.999,(x+1080)/10)),v=Math.max(0,Math.min(4.999,(z+400)/20)),i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j
 const alto=(tozal[j][i]*(1-a)+tozal[j][i+1]*a)*(1-b)+(tozal[j+1][i]*(1-a)+tozal[j+1][i+1]*a)*b
 return alto<h?h:h+(alto-h)*cara(x-ejeN340(z))*levante(x)*puntas[0](z)*puntas[1](z)
}
export function conSierra(suelo,rejilla){
 const altura=base=>(x,z)=>{
   const h=conTozal(base(x,z),x,z)
   const i=Math.floor((x-X0)/L),j=Math.floor((z-Z0)/L)
   const m=hospital(x,z)
   if(i<0||j<0||i>=NX||j>=NZ||!trama[i+j*NX])return m?h+(rejilla(x,z)-h)*m:h
   const {d,s:t,lado}=prolongado.project(x,z),s=t-N
   if(d>=235)return m?h+(rejilla(x,z)-h)*m:h
   const f=z> -1800?1-(1-m)*(1-lejos(d)*termalisme[0](s)*termalisme[1](s)):lado<0?mar(d)*lejosN(d)*norte[0](s)*norte[1](s):0
   return f?h+(rejilla(x,z)+(z> -1800?0:cota(Math.max(0,s))-real(Math.max(0,s)))-h)*f:h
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
