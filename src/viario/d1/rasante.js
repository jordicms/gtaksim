import {taludEscala} from './escalera.js'

// Los dos perfiles cruzan a distinta altura. Las referencias de los
// tableros son los extremos de los tramos centrales, en metros de juego.
// El MDT05 no distingue en una misma celda el carril inferior del superior.
export function tramo(x,z,u,v,semi,desde,hasta,corte){
 const l=Math.hypot(u-x,v-z),dx=(u-x)/l,dz=(v-z)/l
 const centro=[(x+u)/2,(z+v)/2]
 const s=(a,b)=>(a-centro[0])*dx+(b-centro[1])*dz
 const d=(a,b)=>(b-centro[1])*dx-(a-centro[0])*dz
 const at=(t,q)=>[centro[0]+t*dx-q*dz,centro[1]+t*dz+q*dx]
 // Planta de los estribos en el mismo sistema que el gálibo. El
 // vano del tren va en esviaje. El de la variante es perpendicular.
 const portal=corte||s,paso=portal(...at(1,0))-portal(...at(0,0))
 const ancho=semi+1.23
 const estribos=[-1,1].map(k=>{
   const borde=k<0?desde:hasta
   const esquina=(dist,lado)=>{
     const q=lado*ancho
     return at((borde+k*dist-portal(...at(0,q)))/paso,q)
   }
   const fondo=corte?1.13:l/2-.3-Math.abs(borde)
   return [esquina(0,-1),esquina(0,1),esquina(fondo,1),esquina(fondo,-1)]
 })
 return {s,d,l,at,semi,angle:Math.atan2(dx,-dz),portal,desde,hasta,estribos,ancho}
}
const viaTren=(x,z)=>x+1578.18-(z-595.35)*.04
export const nacional=tramo(-1156.3,605.5,-1145.9,633.4,7.53,-4.98,8.48)
export const ferrocarril=tramo(-1594.7,612.1,-1562,578.6,5.08,-11.12,11.12,viaTren)
export const defensasBajas=[nacional.desde+.62,nacional.hasta-.62]
export const mezcla=(h,c,f)=>{
 if(f<=0)return h
 if(f>=1)return c
 return h+(c-h)*f*f*(3-2*f)
}
export const cotaN=s=>30.12+s*.0041
export const cotaCV=s=>45.85-.027*s

function variante(x,z,h){
 const t=nacional.s(x,z),d=nacional.d(x,z),w=Math.abs(d)
 // La nacional y su salida se apoyan de nuevo en el terreno a
 // ambos lados del vano. Hay un carril de aceleración en el oeste.
 const borde=9.4+Math.max(0,Math.min(4.2,(t-13)*.4))
 const ala=d<0?mezcla(11,5.25,(-t-48)/25):11
 const banco=mezcla(h,cotaN(t),Math.min((borde+ala-w)/ala,(94-Math.abs(t))/39,(720-z)/37))
 // A poniente, los dos lazos rodean el cruce al mismo nivel que el
 // paso inferior. El camino de festivales permanece sobre el talud.
 const valle=24.34+.017*Math.max(0,d-3)+.000096*Math.min(d,0)**2
 const u=Math.max((625-z)/89,(z-625)/95)
 const piso=u>=1?banco:valle+(banco-valle)*u*(1+.29*(1-u)*(2*u-1))
 const pie=1209+Math.max(0,Math.min(3.88,(z-655)*.168,(707-z)*.19))
 const lazo=mezcla(banco,piso,Math.min((x+pie)/6,Math.max((d-25)/12,(88-t)/30)))
 // A levante el fondo sube suavemente hacia el óvalo de Castelló.
 const a=-8.55-.032*Math.max(0,-d-16),b=10.72+.102*Math.max(0,-d-16)
 const margen=Math.min(t-a,b-t)
 // El fondo de la trinchera queda entre los muros, por debajo de
 // la bifurcación. La coronación sur termina antes del arcén del
 // ramal y la aleta norte no corta el acceso a la glorieta.
 const rampa=Math.min(10.47,(t>0?2.77:3.54)+Math.max(0,w-9)*.35)
 const corte=mezcla(banco,valle,Math.min(1+margen/rampa,(-1067-x)/32,(z-581)/11))
 return d<=8?corte:mezcla(corte,lazo,(d-8)/15)
}

function desert(x,z,h){
 const t=ferrocarril.s(x,z),d=ferrocarril.d(x,z)
 const via=viaTren(x,z)
 // Dar continuidad a la meseta del paso. El relieve suavizado de
 // la ladera no debe imponerse como peralte entre los dos vados.
 if(x< -1603&&z>591&&z<618){
   const f=Math.min((x+1620)/5.8,(-1603-x)/4.3,(z-591)/11,(614-z)/5.7)
   h=mezcla(h,h+.039*(x+1612.53),f)
 }
 // El eje de la bajada se desplaza gradualmente hacia el polígono.
 const w=Math.abs(d+.031*Math.max(0,t-23))
 const m=ferrocarril.l/2
 const oeste=mezcla(h+.11*Math.max(0,Math.min(t+59.76,(x+1620)/.698)),cotaCV(-m)+.06*(t+m),(t+50)/(50-m))
 // Acuerdo vertical de cinco metros. Cota y tangente continuas
 // en los dos extremos del tablero y en el arranque de la bajada.
 const u=Math.abs(t)-m
 const acuerdo=u>0&&u<5?u*(1-u/5)**3:0
 const apoyo=t< -m?oeste+.087*acuerdo:t<m?cotaCV(t):cotaCV(m)-.086*u+.059*acuerdo
 // El pie del terraplén se retrae junto al quiebro de Montemolino.
 const pieOeste=mezcla(11.9,9.12,(-t-22)/10)
 // V112 y V115. Al pie del murete quedan dos carriles y el andén.
 // El muro absorbe el desnivel sin peraltar la curva del camino.
 const lateral=t+m
 const ancho=d<0?mezcla(pieOeste,6.42,Math.min((lateral+24)/6,(-4-lateral)/4)):11.9
 const rampa=mezcla(h,apoyo,Math.min((ancho-w)/(ancho-5.46),(t+61)/2,(151-t)/26))
 // La plataforma del tren sigue su propia directriz, a cota inferior.
 const vias=38.04+.012*(z-595.35)
 // En la curva al norte del puente quedan 9,2 m desde el centro
 // de la vía doble al arcén. No hundir la rueda exterior en el corte.
 const bajo=mezcla(0,1,(14.24-Math.abs(d))/7.94)
 const fondo=6.07+(ferrocarril.hasta-6.07+.18)*bajo
 const abierto=mezcla(12.04,8.94,(575-z)/14)
 const pie=abierto+(12.86-abierto)*bajo
 return mezcla(rampa,vias,Math.min((pie-Math.abs(via))/(pie-fondo),(76-Math.abs(z-595.35))/49))
}
export function rasante(x,z,h){
 if(z>507&&z<720&&x> -1241&&x< -1067)return variante(x,z,h)
 if(z>466&&z<673&&x> -1620&&x< -1460)return taludEscala(x,z,desert(x,z,h))
 return h
}
export function cercaDesnivel(x,z,r){
 if(z<466-r||z>720+r)return false
 if(x> -1241-r&&x< -1067+r)
   return Math.abs(nacional.s(x,z))<43+r&&Math.abs(nacional.d(x,z))<72+r
 if(x< -1460+r&&x> -1620-r)
   return Math.abs(ferrocarril.d(x,z))<22+r||Math.abs(x+1578)<18+r
 return false
}
