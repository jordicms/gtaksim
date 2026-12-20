import {box} from '../../art.js'
import {dist,move,yaw,random} from '../../geo.js'
import {ejes,juan,limite} from './trazas.js'

// V29–33. La embocadura de la vía antigua está entre las dos
// sendas. Contorno de la propia obra, no una barrera en la pista.
const frente=[[-485.74,-1531.29],[-486.19,-1535.14],[-484.68,-1535.97],[-481.75,-1533.61]]
// El volumen sólido abarca el desmonte, salvo el borde enrasado.
const [p,q,r,t]=frente
export const desague=[p,[-487.24,-1532.41],[-487.23,-1536.07],[-485.46,-1537.34],[-483.1,-1536.13],t]
const medio=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]

export function cuneta({paving,batch,plants,height}){
 const at=(p,h)=>[p[0],height(...p)+h,p[1]]
 const muro=(a,b,ha,hb,c)=>paving.quad(at(a,-.08),at(b,-.08),at(b,hb),at(a,ha),c)
 const tono='#cda57d',alza=1.48
 muro(q,r,alza,alza,'#412f24')
 for(const [a,b,k] of [[p,q,1],[t,r,-1]]){
   const u=yaw(a,b),adentro=(p,d)=>move(p,u,0,d*k)
   const A=adentro(a,.37),B=adentro(b,.37)
   muro(a,b,.12,alza,'#b49470')
   muro(A,B,.12,alza,tono)
   muro(a,A,.12,.12,tono)
   muro(b,B,alza,alza,tono)
   paving.quad(at(a,.12),at(b,alza),at(B,alza),at(A,.12),'#d7ac81')
   for(let j=0;j<7;j++){
     for(let i=j;i<7;i++){
       const m=medio(a,b,(i+.54)/7)
       batch.add(box,(i+j)%3?'#d9b685':'#f0d7b4',m[0],height(...m)+.118+j*.18,m[1],.049,.157,dist(a,b)/7-.043,-u)
     }
   }
 }
 // Desmonte tras las aletas. El pretil y la mayor altura quedan
 // dentro del contorno sólido, lejos del camino de tierra.
 const tierra='#c5aa81'
 const fondo=[-487.82,-1536.45]
 paving.quad(at(q,alza),at(r,alza),at([-485.81,-1537.94],.01),at(fondo,.01),tierra)
 paving.quad(at(p,.09),at(q,alza-.06),at(fondo,.01),at([-487.58,-1532.62],0),tierra)
 paving.quad(at(t,.1),at(r,alza-.06),at([-485.81,-1537.94],.01),at([-482.98,-1536.52],0),tierra)
 const ang=yaw(p,t),mid=medio(p,t,.5)
 for(const h of [.41,.86])batch.add(box,'#706c59',mid[0],height(...mid)+h,mid[1],.044,.045,dist(p,t),-ang)
 for(const a of [p,mid,t])batch.add(box,'#726956',a[0],height(...a)+.41,a[1],.055,.94,.055,-ang)
 // El bordillo exterior sigue la línea pintada. No hay acera de
 // loseta a este lado. Los tramos de matorral se leen por manchas.
 const u=yaw(...ejes.get(juan)),rng=random(29078)
 const punto=(s,d)=>move(limite,u,s,d)
 for(let s=0;s<84;s+=1.5){
   const a=punto(s,6.17),b=punto(s+1.5,6.17)
   muro(a,b,.124,.124,'#c7bca8')
   paving.quad(at(a,.124),at(b,.124),at(punto(s+1.5,6.34),.141),at(punto(s,6.34),.141),s%6?'#d9d3be':'#e2ddcb')
 }
 for(const [desde,hasta,d] of [[6,13,12.85],[19,27,12.65],[32,47,12.6],[52,64,12.2],[67,74,12.3],[81,87,12.35],[98,104,17.1]]){
   for(let s=desde;s<hasta;s+=.92+rng()*1.34){
     const [x,z]=punto(s,d+rng()*1.46),h=.46+.97*rng()
     batch.add(plants.Seto,rng()>.57?'#839153':'#717d48',x,height(x,z)+h*.19,z,1.58+rng(),h,1.31+rng(),rng()*6)
   }
 }
}
