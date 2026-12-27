import {trazado} from '../viario/carretera/trazado.js'
import {ejeNorte} from '../viario/n340/trazas.js'
import {bocas} from './tunel.js'

// Roca a la vista en los cortes grandes: las dos trincheras del tren y el corte de la N-340
// al norte del Tozal. La rejilla del terreno los deja en facetas de seis metros; aquí va
// encima una piel de metro y medio, con vetas y salientes. Las medidas son estimadas.
const ocres=['#b39c79','#c0ab88','#a68e6d','#b8a27f','#98866a'],grises=['#b4aa97','#c2b8a4','#a39987','#ada28d','#948a79']
const azar=(a,b,c)=>{const s=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;return s-Math.floor(s)}
const suave=t=>{const f=Math.max(0,Math.min(1,t));return f*f*(3-2*f)}
const PASO=1.6,TIRA=8

// Trinchera: la pared sale a 45° del pie, a siete metros y medio de la vía, y acaba donde
// alcanza el monte. `perfil(s, height)` da los nudos [distancia al eje, cota], de abajo arriba.
const pared=(eje,cota,lado)=>(s,height)=>{
 const filas=[];let d=7.2
 for(;d<34;d+=1.35){
   const y=height(...eje.at(s,lado*d))
   if(d>8.6&&y<cota+d-7.5-.8)break
   filas.push([d,Math.max(y,cota+Math.max(0,d-7.5))+(filas.length?.3:-.1)])
 }
 if(filas.length<4)return []
 filas.push([d+.9,height(...eje.at(s,lado*(d+.9)))-.35])
 return filas
}
// Corte de la nacional: cara casi vertical detrás del murete y una coronación que muere
// en la ladera.
const DESDE=128,HASTA=290,PIE=8.3
const cara=(s,height)=>{
 const alza=suave((s-DESDE)/16)*suave((HASTA-s)/22),y=d=>height(...ejeNorte.at(s,d)),pie=y(PIE)
 const alto=(Math.max(y(16)-pie,4.5)+1.1*Math.sin(s*.19)+.7*Math.sin(s*.53+1))*alza
 if(alto<1)return []
 const n=6
 return [...Array.from({length:n+1},(_,i)=>[PIE+1.5*(i/n)**1.4,pie+alto*i/n-(i?0:.3)]),[12.5,Math.max(pie+alto*.98,y(12.5)+.3)],[17,y(17)-.2]]
}
const cortes=[
 ...bocas.flatMap(({eje:p,cota},i)=>{const eje=trazado(p);return [-1,1].map(lado=>({id:i*2+(lado+3)/2,eje,lado,desde:1.4,hasta:eje.length-2,perfil:pared(eje,cota,lado),tonos:ocres}))}),
 {id:9,eje:ejeNorte,lado:1,desde:DESDE,hasta:HASTA,perfil:cara,tonos:grises}
]
// Una tira de ocho metros por entrada: cada casilla dibuja las suyas.
export const pieles=cortes.flatMap(c=>Array.from({length:Math.ceil((c.hasta-c.desde)/TIRA)},(_,i)=>{
 const a=c.desde+i*TIRA,b=Math.min(c.hasta,a+TIRA),[x,z]=c.eje.at((a+b)/2,c.lado*10)
 return {c,a,b,x,z}
}))
// Los nudos se mueven según su sitio, no según la tira: dos tiras seguidas casan.
export function piel(capa,{c,a,b},height){
 const {id,eje,lado,perfil,tonos}=c,n=Math.max(1,Math.round((b-a)/PASO))
 const columna=i=>{
   const s=a+(b-a)*i/n,filas=perfil(s,height),k=Math.round(s*10)
   return filas.map(([d,y],j)=>{
     const borde=j===0||j===filas.length-1,m=borde?0:1
     const [x,z]=eje.at(s+m*(azar(k,j,id)-.5)*.7,lado*(d+m*(azar(j,k,id+3)-.62)*.95))
     return [x,y+m*(azar(k,j,id+7)-.4)*.6,z]
   })
 }
 let antes=columna(0)
 for(let i=1;i<=n;i++){
   const ahora=columna(i),l=Math.min(antes.length,ahora.length)
   for(let j=1;j<l;j++){
     const w=azar(Math.round((a+(b-a)*i/n)*10),j,id+11),veta=(j+Math.floor(w*1.4))%tonos.length
     capa.quad(antes[j-1],ahora[j-1],ahora[j],antes[j],tonos[veta])
   }
   // Donde un perfil acaba antes que su vecino, un abanico cierra el borde.
   const larga=antes.length>ahora.length?antes:ahora,corta=larga===antes?ahora:antes
   if(corta.length)for(let j=l;j<larga.length;j++)capa.tri(larga[j-1],larga[j],corta.at(-1),tonos[j%tonos.length])
   antes=ahora
 }
}
