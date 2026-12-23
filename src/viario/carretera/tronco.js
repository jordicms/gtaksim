import {dist} from '../../geo.js'
import {trazado} from './trazado.js'
import {cortes} from './vista.js'
import {franja} from './calzada.js'
import {linea,paralela} from './marcas.js'
import {hito} from './senales.js'

// Une las vías de un tronco, en orden, en un solo eje. Cada una se gira si hace falta.
export function encadena(vias){
 let p=[]
 for(const {p:v} of vias){
   if(!p.length){p=[...v];continue}
   const q=dist(p.at(-1),v[0])<=dist(p.at(-1),v.at(-1))?v:[...v].reverse()
   if(p.length===vias[0].p.length&&Math.min(dist(p[0],v[0]),dist(p[0],v.at(-1)))<Math.min(dist(p.at(-1),v[0]),dist(p.at(-1),v.at(-1)))){p.reverse();p.push(...(dist(p.at(-1),v[0])<=dist(p.at(-1),v.at(-1))?v:[...v].reverse()).slice(1));continue}
   p.push(...q.slice(1))
 }
 return trazado(p)
}

// Índice de calzadas que tocan un tronco: `pisa(x, z, m)` dice si el punto cae en
// alguna. Abre las líneas de borde y la berma en cada cruce, sin listas a mano.
export function calzadas(vias){
 const celdas=new Map(),L=24,clave=(i,j)=>i*100003+j
 for(const {p,w} of vias)for(let i=1;i<p.length;i++){
   const [a,b]=[p[i-1],p[i]],m=w/2+3
   for(let x=Math.floor((Math.min(a[0],b[0])-m)/L);x<=(Math.max(a[0],b[0])+m)/L;x++)for(let z=Math.floor((Math.min(a[1],b[1])-m)/L);z<=(Math.max(a[1],b[1])+m)/L;z++){
     const k=clave(x,z);if(!celdas.has(k))celdas.set(k,[]);celdas.get(k).push([a,b,w/2])
   }
 }
 return (x,z,m=0)=>(celdas.get(clave(Math.floor(x/L),Math.floor(z/L)))||[]).some(([a,b,w])=>{
   const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)))
   return Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t)<w+m
 })
}

// Tramos [desde, hasta] del eje, a la distancia `d`, en los que no hay boca.
export function libres(eje,d,pisa,{desde=0,hasta=eje.length,margen=.2,paso=1.5,minimo=4}={}){
 const r=[];let a=null
 for(const s of cortes(desde,hasta,paso)){
   const cruza=pisa(...eje.at(s,d),margen)
   if(!cruza&&a===null)a=s
   if((cruza||s===hasta)&&a!==null){if(s-a>=minimo)r.push([a,s]);a=null}
 }
 return r
}

// Sección corriente: eje, bordes, berma de zahorra e hitos de arista. `carril`,
// distancia del eje a la línea de borde; `continua(s)`, dónde no se adelanta.
export function troncoCorriente(v,eje,{desde=0,hasta=eje.length,semi,carril=3.6,berma=1.6,pisa=()=>false,continua=()=>false,hitos=50,tierra='#bfb094'}){
 const e=cortes(desde,hasta,12)
 let i=1
 while(i<e.length){
   const c=continua((e[i-1]+e[i])/2),a=e[i-1]
   while(i<e.length&&continua((e[i-1]+e[i])/2)===c)i++
   linea(v,paralela(eje,0,a,e[i-1],8),c?{ancho:.13}:{ancho:.12,trazo:3.5,hueco:9})
 }
 for(const k of [-1,1]){
   for(const [a,b] of libres(eje,k*carril,pisa,{desde,hasta}))linea(v,paralela(eje,k*carril,a,b,8),{ancho:.15})
   for(const [a,b] of libres(eje,k*(semi+berma*.6),pisa,{desde,hasta,margen:.4}))
     franja(v,v.gravel,eje,{desde:a,hasta:b,de:k*(semi-.08),a:k*(semi+berma),y:-.03,color:tierra,paso:5})
   if(hitos)for(let s=desde+hitos/2;s<hasta;s+=hitos){
     const p=eje.at(s,k*(semi+.35))
     if(!pisa(...p,1.2))hito(v,p,eje.angle(s)+(k<0?Math.PI:0))
   }
 }
}
