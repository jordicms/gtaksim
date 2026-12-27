import {inland,junction,margin,seaEdge} from '../../../terrers.js'
import {offset} from '../../../ratlla.js'
import {OBRA as O} from './obra.js'

// Hacia el mar la acera no es igual en toda la avenida (fotos de noviembre de 2024):
// baldosa gris hasta el mirador, paños granates ante la celosía y, desde el Eurosol,
// losa gris con bandas crema. El carril pasa allí a adoquín, con bordillo teja.
export const finGris=1618,paseoGris=2074,finAdoquin=2600
export const baldosa=z=>z<finGris?[O.gris,'#a5a29b']:z<paseoGris?[O.acera,'#ffffff']:[O.paseo,'#aca89f']
export const TEJA='#b98c68'

// Aceras, carril bici y bordillos de un tramo [z0,z1], un dedo por encima de
// los del juego y con sus mismas filas y anchos: nada cambia de sitio.
export function* firme(obra,plan,height,[z0,z1]){
 const {at,cycle,cuts,marks}=plan,filas=[z0,...cuts.filter(z=>z>z0+.05&&z<z1-.05),z1]
 const left=t=>cycle(t)-1.11,right=t=>cycle(t)+1.11,kerb=t=>Math.min(left(t),margin(t))
 const punto=(t,d,y)=>{const [x,z]=at(t,d);return [x,height(x,z)+y,z]}
 // Metros recorridos por el eje, para que las losetas no se estiren en curva.
 let s=0
 for(let i=1;i<filas.length;i++){
   if(i%12===0)yield
   const a=filas[i-1],b=filas[i],m=(a+b)/2,p=at(a,0),q=at(b,0),l=Math.hypot(q[0]-p[0],q[1]-p[1]),S=s;s+=l
   const banda=(tipo,c,d0,d1,y0,y1,ancho,{origen=d0,signo=1}={})=>{
     const f=(t,d)=>typeof d==='function'?d(t):d,A0=f(a,d0),A1=f(a,d1),B0=f(b,d0),B1=f(b,d1),v=(t,d)=>signo*(d-f(t,origen))
     obra.cara([punto(a,A0,y0),punto(b,B0,y0),punto(b,B1,y1),punto(a,A1,y1)],tipo,c,[[S,v(a,A0)],[S+l,v(b,B0)],[S+l,v(b,B1)],[S,v(a,A1)]],undefined,ancho)
   }
   const canto=(d,y0,y1,c='#b3afa6')=>{const f=t=>typeof d==='function'?d(t):d;obra.cara([punto(a,f(a),y0),punto(b,f(b),y0),punto(b,f(b),y1),punto(a,f(a),y1)],O.granito,c,[[S,0],[S+l,0],[S+l,y1-y0],[S,y1-y0]],[.75,.75,1,1])}
   const paso=marks.some(q=>Math.abs(q.z-m)<1.9),alto=m>2074,h=alto?.105:.021
   // Hacia el mar: carril a la cota de la calzada, bordillo y acera.
   {
     const [losa,tono]=baldosa(m),adoquin=alto&&m<finAdoquin
     banda(adoquin?O.adoquin:O.carril,adoquin?'#a5796a':'#ffffff',kerb,right,h,h,right(m)-kerb(m),{origen:kerb})
     if(alto&&!paso){canto(t=>kerb(t)-.012,-.01,h+.022,TEJA);banda(O.granito,TEJA,t=>kerb(t)-.012,t=>kerb(t)+.3,h+.022,h+.022,0)}
     const f=seaEdge(m),y=paso?.144:.137,dentro=t=>right(t)+.15
     canto(t=>right(t)-.022,h-.03,y,paso?'#a9958a':'#b3afa6')
     banda(O.granito,paso?'#b39a8c':'#c0bcb3',t=>right(t)-.022,dentro,y,y,0)
     if(paso){banda(O.botones,'#a8584a',dentro,t=>right(t)+.95,y,y,0);if(f-right(m)>1.1)banda(losa,tono,t=>right(t)+.95,f,y,y,f-right(m)-.95)}
     else banda(losa,tono,dentro,f,y,y,f-right(m)-.15)
   }
   // Hacia el pueblo.
   if(!junction(m)){
     const y=.128,fondo=t=>inland(t)-2.09,borde=t=>inland(t)-.15
     if(paso){
       banda(O.acera,'#ffffff',t=>inland(t)-.9,fondo,y,y,1.19,{signo:-1})
       banda(O.botones,'#a8584a',t=>inland(t)+.01,t=>inland(t)-.9,.052,y,0,{signo:-1})
     }else{
       canto(t=>inland(t)+.02,.0,y)
       banda(O.granito,'#c0bcb3',t=>inland(t)+.02,borde,y,y,0,{signo:-1})
       banda(O.acera,'#ffffff',borde,fondo,y,y,1.94,{signo:-1})
     }
   }
 }
}
// Suelo de un patio hundido y de un entarimado: polígono convexo a una cota.
export function losa(obra,p,y,tipo,c,extra=0,giro=0){
 const C=Math.cos(giro),S=Math.sin(giro),uv=([x,z])=>[(x+240)*C+(z-1700)*S,(z-1700)*C-(x+240)*S]
 for(let j=2;j<p.length;j++){
   const t=[p[0],p[j-1],p[j]],P=t.map(([x,z])=>[x,typeof y==='function'?y(x,z):y,z])
   obra.cara([...P,P[2]],tipo,c,[...t.map(uv),uv(t[2])],undefined,extra)
 }
}
export function rect(q,w,l){return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>offset(q,i*w/2,j*l/2).slice(0,2))}
