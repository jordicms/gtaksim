import {box} from '../../art.js'
import {plataforma} from '../trazos.js'
import {paso,cotaPaso,cotaVia,ejeVia} from './rasante.js'

// Puente de Seixa. En la ortofoto se ven la calzada de 6 m, una banda clara a
// cada lado y dos pretiles. El canto, los pilares y los estribos son estimados.
const filas=[]
for(let z=680;z<=1550;z+=10){const w=Math.min(8.5,4.4+Math.min(z-680,1550-z)*.07);filas.push([z,ejeVia(z)-w,ejeVia(z)+w])}
export function puenteSeixa({gravel,paving,batch,height}){
 const {at,semi:w,l,angle}=paso,m=l/2,g=Math.atan(.05)
 const q=(s,d,h)=>{const [x,z]=at(s,d);return [x,cotaPaso(s)+h,z]}
 const banda=(capa,u,v,h,c)=>{
   const n=Math.ceil(l/4)
   for(let i=0;i<n;i++){
     const a=-m+l*i/n,b=-m+l*(i+1)/n
     capa.quad(q(a,u,h),q(b,u,h),q(b,v,h),q(a,v,h),c)
   }
 }
 const pieza=(s,d,h,largo,b,alto,c,pendiente=g)=>{
   const [x,y,z]=q(s,d,h)
   batch.add(box,c,x,y,z,b,alto,largo,-angle,pendiente)
 }
 const cemento='#b4afa2',sombra='#8f8c82'
 plataforma(filas,gravel,height,'#a59d90',.012)
 banda(gravel,-3,3,.021,'#bab7ae')
 for(const k of [-1,1])banda(paving,k*3,k*w,.024,'#cfcac0')
 pieza(0,0,-.25,l,2*w,.48,cemento)
 for(let d=-3.6;d<4;d+=1.8)pieza(0,d,-.75,l-2,.55,.55,sombra)
 for(const k of [-1,1]){
   pieza(0,k*(w-.15),.4,l,.3,.84,'#d3cec2')
   pieza(0,k*(w-.15),.85,l,.36,.08,'#e2ded3')
 }
 // Una fila de pilares al pie de cada talud, fuera de las dos vías.
 for(const p of pilares){
   const s=paso.s(...p.centro),[x,z]=p.centro,suelo=height(x,z)-.4,alto=cotaPaso(s)-1-suelo
   batch.add(box,cemento,x,suelo+alto/2,z,p.ancho,alto,p.fondo,-angle)
 }
 for(const k of [-1,1])pieza(k*8.6,0,-1.2,.9,2*w-.8,.5,cemento)
 for(const muro of paso.estribos){
   const cara=muro.map(([x,z])=>[x,cotaPaso(paso.s(x,z))-.45,z]),base=muro.map(([x,z])=>[x,cotaVia(z)+1.5,z])
   for(let i=0;i<4;i++){const j=(i+1)%4;paving.quad(base[i],base[j],cara[j],cara[i],'#c6c0b2')}
 }
}
export const pilares=[-8.6,8.6].flatMap(s=>[-3.2,0,3.2].map(d=>{
 const ancho=.8,fondo=.8,e=(a,b)=>paso.at(s+a*fondo/2,d+b*ancho/2)
 return {centro:paso.at(s,d),ancho,fondo,p:[e(-1,-1),e(1,-1),e(1,1),e(-1,1)]}
}))
