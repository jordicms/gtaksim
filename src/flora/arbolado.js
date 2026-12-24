import montornes from './plantado/montornes.js'
import parreta from './plantado/parreta.js'
import refugi from './plantado/refugi.js'
import bartola from './plantado/bartola.js'
import montemolino from './plantado/montemolino.js'
import termalisme from './plantado/termalisme.js'
import heliopolis from './plantado/heliopolis.js'

// Árboles medidos uno a uno en la ortofoto, por casillas de 180 m. Donde los hay,
// la ciudad no planta al azar.
const B='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',valor=Object.fromEntries([...B].map((c,i)=>[c,i]))
const especie=['pine','orchard','scrub','naranjo','naranjo','cypress']
// Radio de la copa del modelo cuando mide un metro de alto y uno de ancho.
const copa={pine:.52,orchard:.72,scrub:.9,naranjo:.9,cypress:.2}
const medido=Object.assign({},montornes,parreta,refugi,bartola,montemolino,termalisme,heliopolis)
export function arbolado(cx,cz,small){
 const t=medido[Math.floor(cx/180+.5)+','+Math.floor(cz/180+.5)]
 if(t===undefined)return
 const lista=[]
 for(let i=0,n=0;i<t.length;i+=7,n++){
   const v=k=>valor[t[i+k]],kind=especie[t[i+4]],h=v(5)/5,r=v(6)/10
   // En Eco van la mitad de las matas y tres de cada cuatro pinos pequeños.
   if(small&&(kind==='scrub'?n%2:r<1.7&&kind!=='cypress'&&n%4===1))continue
   lista.push({x:cx+(v(0)*64+v(1))*180/4096,z:cz+(v(2)*64+v(3))*180/4096,h,r,kind,width:Math.max(.45,Math.min(1.7,r/(copa[kind]*h)))})
 }
 return lista
}
export const casillasMedidas=()=>Object.keys(medido)
