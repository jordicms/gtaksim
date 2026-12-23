import {dist} from '../../geo.js'
import {roadArrow} from '../markings.js'
import {cortes} from './vista.js'

export const blanco='#f7f5ea'
// Señalización horizontal en coordenadas del mundo. Los puntos salen de la
// ortofoto o de un eje: `linea(v, [[x,z],…], {ancho, trazo, hueco})`.
export function linea(v,p,{ancho=.12,trazo=0,hueco=0,color=blanco,y=.041}={}){
 if(!trazo){for(let i=1;i<p.length;i++)v.strip(v.paint,p[i-1],p[i],ancho,0,y,color,.03);return}
 let resto=0
 for(let i=1;i<p.length;i++){
   const [a,b]=[p[i-1],p[i]],l=dist(a,b),q=t=>[a[0]+(b[0]-a[0])*t/l,a[1]+(b[1]-a[1])*t/l]
   for(let s=-resto;s<l;s+=trazo+hueco)if(s+trazo>0)v.strip(v.paint,q(Math.max(0,s)),q(Math.min(l,s+trazo)),ancho,0,y,color)
   resto=(l+resto)%(trazo+hueco)
 }
}
// Línea paralela a un eje entre dos estaciones.
export const paralela=(eje,d,a=0,b=eje.length,paso=3)=>cortes(a,b,paso).map(s=>eje.at(s,typeof d==='function'?d(s):d))

const largo=p=>p.slice(1).reduce((s,q,i)=>s+dist(p[i],q),0)
function sobre(p,f){
 let s=largo(p)*Math.max(0,Math.min(1,f))
 for(let i=1;i<p.length;i++){
   const l=dist(p[i-1],p[i])
   if(s<=l||i===p.length-1)return p[i-1].map((v,k)=>v+(p[i][k]-v)*Math.min(1,s/l))
   s-=l
 }
}
// Zona cebreada entre dos bordes que empiezan por el mismo extremo. `espiga`
// dibuja la uve de una divergencia; sin ella, franjas oblicuas. `avance`, metros
// que adelanta el centro o el segundo borde.
export function cebreado(v,a,b,{paso=3.2,ancho=.9,avance=1.6,espiga=true,contorno=true}={}){
 const l=(largo(a)+largo(b))/2,n=Math.floor(l/paso)
 for(let i=0;i<n;i++){
   const t=(i+.5)*paso/l,[p,q]=[sobre(a,t),sobre(b,t)],k=avance/l
   if(dist(p,q)<.45)continue
   if(espiga){
     const m=[0,1].map(j=>(sobre(a,t+k)[j]+sobre(b,t+k)[j])/2)
     v.strip(v.paint,p,m,ancho,0,.039,blanco);v.strip(v.paint,m,q,ancho,0,.039,blanco)
   }else v.strip(v.paint,p,sobre(b,t+k),ancho,0,.039,blanco)
 }
 if(contorno)for(const p of [a,b])linea(v,p,{ancho:.15})
}
// Flecha de carril de carretera (5 m). `giro` −1, 0 o 1.
export function flecha(v,p,rumbo,giro=0,escala=1.5){
 roadArrow((a,b,w=.12,c=blanco,y=.041)=>v.strip(v.paint,a,b,w,0,y,c))(p,rumbo,giro,escala)
}
// Línea de ceda el paso: triángulos entre dos puntos, con la punta hacia quien llega.
export function ceda(v,a,b){
 const l=dist(a,b),n=Math.max(2,Math.round(l/.9)),u=[(b[0]-a[0])/l,(b[1]-a[1])/l]
 for(let i=0;i<n;i++)v.strip(v.paint,[a[0]+u[0]*(i+.15)*l/n,a[1]+u[1]*(i+.15)*l/n],[a[0]+u[0]*(i+.7)*l/n,a[1]+u[1]*(i+.7)*l/n],.4,0,.041,blanco)
}
