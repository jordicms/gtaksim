import {vista} from './vista.js'
import {franja} from './calzada.js'
import {linea,paralela} from './marcas.js'
import {barrera,barandilla,bionda} from './barreras.js'
import {muro} from './muros.js'
import {tablero} from './tablero.js'
import {trazado} from './trazado.js'

// Puente de una carretera de dos sentidos sobre otra: tablero de losa con pilas,
// pretiles, calzada y las aletas de los estribos. `paso` es su tramo(), `cota(s)` su
// rasante, `plataforma(x, z)` la de sus rampas y `pilas`, las distancias al eje de la
// carretera de abajo.
export function pasoSuperior(base,obra,{paso,cota,plataforma,portal,semi,vano,pilas,borde=semi-1.25,desde=-paso.l/2,hasta=paso.l/2}){
 const v=vista(base,base.height,obra)
 const alto=(x,z)=>Math.abs(paso.s(x,z))<=paso.l/2+.05&&Math.abs(paso.d(x,z))<semi+.7?cota(paso.s(x,z)):base.height(x,z)
 const n=vista(base,alto,obra),sube=vista(base,(x,z)=>alto(x,z)+.22,obra),recto=trazado([paso.at(-paso.l/2,0),paso.at(paso.l/2,0)]),[i,j]=[desde,hasta].map(s=>s+paso.l/2)
 const s=x=>{let p=-paso.l/2,q=paso.l/2;for(let i=0;i<30;i++){const m=(p+q)/2;portal(...paso.at(m,0))<x?p=m:q=m}return p}
 tablero(v,{paso,cota,canto:1,vuelo:.12,suelo:v.height,pilas:pilas.map(x=>({s:s(x),d:[-semi*.56,semi*.56],radio:.42,ancho:1}))})
 franja(n,n.asphalt,recto,{de:-semi+.3,a:semi-.3,y:.02})
 for(const k of [-1,1]){
   // Bordillo claro con la bionda encima y, por fuera, la barandilla azul de barrotes.
   barrera(n,recto,{desde:i,hasta:j,d:k*(semi-.27),alto:.3,recto:true,paso:6,color:'#d5cdb9'})
   bionda(sube,recto,{desde:i,hasta:j,d:k*(semi-.3),mira:-k,terminal:'corto',paso:6})
   barandilla(n,recto,{desde:i,hasta:j,d:k*(semi+.02),alto:1.15,base:.1,tubos:[.12,1.15],balaustres:.42,paso:3})
   linea(n,paralela(recto,k*borde,0,recto.length,6),{ancho:.13,y:.05})
   // Aletas de hormigón: retienen la tierra junto a cada estribo.
   const boca=h=>{const e=portal(...paso.at(1,0))-portal(...paso.at(0,0));return (h-portal(...paso.at(0,k*semi)))/e}
   for(const [desde,hasta]of [[boca(-vano)-11,boca(-vano)],[boca(vano),boca(vano)+11]])
     muro(v,{at:(s,d)=>paso.at(s,d)},{desde,hasta,d:k*(semi+.75),mira:k,obra:'hormigon',alto:(x,z)=>plataforma(x,z)+.05,
       pie:(x,z)=>base.height(...paso.at(paso.s(x,z),k*(semi+1.1)))})
 }
 linea(n,[recto.at(0),recto.at(recto.length)],{ancho:.12,y:.05})
}
