import {segment} from '../geo.js'
// El túnel del tren bajo el monte de Termalisme. En el mapa los carriles seguían el
// relieve y subían a noventa metros; en el MDT del IGN van casi llanos, de 38 a 43 m, y el
// monte pasa por encima. Aquí se abren las dos trincheras y se guardan las dos bocas.
// Cada eje va entre las dos vías y empieza en su boca. La cota del sur casa con la vía que ya había.
export const bocas=[
 {eje:[[-1378.4,-849.4],[-1354.9,-905],[-1329.5,-961.2],[-1308.5,-1005.4],[-1300,-1023]],cota:43},
 {eje:[[-1524.1,-384.4],[-1532,-359],[-1533,-332]],cota:41.8}
].map(b=>{
 const [a,c]=b.eje,l=Math.hypot(c[0]-a[0],c[1]-a[1])
 // Hacia dentro del monte.
 return {...b,x:a[0],z:a[1],u:(a[0]-c[0])/l,v:(a[1]-c[1])/l}
})
const MEDIO=7.5,ALTO=8.3,FONDO=8,LEJOS=48
const corte=({eje,cota,x:X,z:Z,u,v},x,z)=>{
 const s=(x-X)*u+(z-Z)*v
 if(s>0){
   // Detrás de la boca el suelo sigue bajo hasta el fondo de la obra y luego sube con el monte.
   const g=Math.abs((x-X)*v-(z-Z)*u)
   return cota+Math.max(g-MEDIO,s>FONDO?ALTO+s-FONDO:0,0)
 }
 let g=1e9;for(let i=1;i<eje.length;i++)g=Math.min(g,segment(x,z,eje[i-1],eje[i]).d)
 return cota+Math.max(0,g-MEDIO)
}
const cerca=(x,z)=>x> -1440&&x< -1240&&z> -1080&&z< -780?bocas[0]:x> -1590&&x< -1470&&z> -450&&z< -300?bocas[1]:null
const excava=base=>(x,z)=>{
 const h=base(x,z),b=cerca(x,z)
 if(!b)return h
 const c=corte(b,x,z)
 return c<h&&c<b.cota+LEJOS?c:h
}
export const conTunel=suelo=>Object.assign(excava(suelo),suelo,suelo.lecho&&{lecho:excava(suelo.lecho)})

// Los carriles que quedan bajo el monte no se dibujan.
const bajo=[[-1378.4,-849.4],[-1437.7,-697.2],[-1486,-542.1],[-1524.1,-384.4]]
export const enTunel=(x,z)=>z> -849&&z< -385&&bajo.some((p,i)=>i&&segment(x,z,bajo[i-1],p).d<5)

// Boca de hormigón: frente con aletas, techo y hastiales, y el hueco oscuro.
const HUECO=9.6,LIBRE=6.7
const obra=({x,z,u,v,cota})=>{
 const giro=Math.atan2(u,v),pon=(lado,dentro)=>[x+lado*v+dentro*u,z-lado*u+dentro*v]
 return {giro,cota,pon}
}
export function boca(batch,b){
 const {giro,cota,pon}=obra(b),caja=(c,l,d,y,w,h,f)=>{const [x,z]=pon(l,d);batch.block(c,x,cota+y,z,w,h,f,giro)}
 for(const k of [-1,1]){
   caja('#a8a294',k*(HUECO/2+1.1),4.9,LIBRE/2-.6,2.2,LIBRE+1.4,9.8)
   caja('#b4ae9f',k*(HUECO/2+4.6),.35,3.1,5,8.4,.7)
 }
 caja('#a8a294',0,5,LIBRE+.7,HUECO+4.4,1.3,10)
 caja('#c2bcac',0,.2,LIBRE+1.5,HUECO+14.6,.35,1.2)
 caja('#15161a',0,2.4,LIBRE/2-.4,HUECO,LIBRE+.9,.3)
}
export const solidosTunel=()=>bocas.map(b=>{
 const {pon}=obra(b),w=HUECO/2+7
 return {p:[pon(-w,.4),pon(w,.4),pon(w,2.4),pon(-w,2.4)]}
})
