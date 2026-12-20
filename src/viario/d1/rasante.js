// Los dos perfiles cruzan a distinta altura. Las referencias de los
// tableros son los extremos de los tramos centrales, en metros de juego.
// El MDT05 no distingue en una misma celda el carril inferior del superior.
function tramo(x,z,u,v,semi){
 const l=Math.hypot(u-x,v-z),dx=(u-x)/l,dz=(v-z)/l
 const centro=[(x+u)/2,(z+v)/2]
 const s=(a,b)=>(a-centro[0])*dx+(b-centro[1])*dz
 const d=(a,b)=>(b-centro[1])*dx-(a-centro[0])*dz
 const at=(t,q)=>[centro[0]+t*dx-q*dz,centro[1]+t*dz+q*dx]
 return {s,d,l,at,semi,angle:Math.atan2(dx,-dz)}
}
export const nacional=tramo(-1156.3,605.5,-1145.9,633.4,7.53)
export const ferrocarril=tramo(-1594.7,612.1,-1562,578.6,5.08)
const mezcla=(h,c,f)=>{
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
 const banco=mezcla(h,cotaN(t),Math.min((borde+11-w)/11,(94-Math.abs(t))/39,(720-z)/37))
 // A poniente, los dos lazos rodean el cruce al mismo nivel que el
 // paso inferior. El camino de festivales permanece sobre el talud.
 const valle=24.34+.017*Math.max(0,d-3)+.000096*Math.min(d,0)**2
 const u=Math.max((625-z)/89,(z-625)/95)
 const piso=u>=1?banco:valle+(banco-valle)*u*(1+.29*(1-u)*(2*u-1))
 const lazo=mezcla(banco,piso,Math.min((x+1209)/6,Math.max((d-25)/12,(88-t)/30)))
 // A levante el fondo sube suavemente hacia el óvalo de Castelló.
 const a=-8.55-.032*Math.max(0,-d-16),b=10.72+.102*Math.max(0,-d-16)
 const margen=Math.min(t-a,b-t)
 const rampa=Math.min(10.47,3.54+Math.max(0,w-9)*.35)
 const corte=mezcla(banco,valle,Math.min(1+margen/rampa,(-1067-x)/32))
 return d<=8?corte:mezcla(corte,lazo,(d-8)/15)
}

function desert(x,z,h){
 const t=ferrocarril.s(x,z),d=ferrocarril.d(x,z)
 const via=x+1578.18-(z-595.35)*.04
 // El eje de la bajada se desplaza gradualmente hacia el polígono.
 const w=Math.abs(d+.031*Math.max(0,t-23))
 const m=ferrocarril.l/2
 const oeste=mezcla(h+.11*Math.max(0,Math.min(t+59.76,(x+1620)/.698)),cotaCV(-m)+.06*(t+m),(t+50)/(50-m))
 const apoyo=t< -m?oeste:t<m?cotaCV(t):cotaCV(m)-.086*(t-m)
 const rampa=mezcla(h,apoyo,Math.min((11.9-w)/6.44,(t+61)/2,(151-t)/26))
 // La plataforma del tren sigue su propia directriz, a cota inferior.
 const vias=38.04+.012*(z-595.35)
 return mezcla(rampa,vias,Math.min((12.04-Math.abs(via))/5.97,(76-Math.abs(z-595.35))/49))
}
export function rasante(x,z,h){
 if(z>507&&z<720&&x> -1241&&x< -1067)return variante(x,z,h)
 if(z>466&&z<673&&x> -1620&&x< -1460)return desert(x,z,h)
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
