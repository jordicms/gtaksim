import montornes from './plantado/montornes.js'
import parreta from './plantado/parreta.js'
import palmes from './plantado/palmes.js'
import refugi from './plantado/refugi.js'
import bartola from './plantado/bartola.js'
import montemolino from './plantado/montemolino.js'
import termalisme from './plantado/termalisme.js'
import heliopolis from './plantado/heliopolis.js'
import buganvillas from './plantado/buganvillas.js'

// Árboles medidos uno a uno en la ortofoto, por casillas de 180 m. Donde los hay,
// la ciudad no planta al azar.
const B='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',valor=Object.fromEntries([...B].map((c,i)=>[c,i]))
const especie=['pine','orchard','scrub','naranjo','naranjo','cypress']
// Radio de la copa del modelo cuando mide un metro de alto y uno de ancho.
const copa={pine:.52,orchard:.72,scrub:.9,naranjo:.9,cypress:.2,buganvilla:.9}
const medido=Object.assign({},montornes,parreta,palmes,refugi,bartola,montemolino,termalisme,heliopolis)
// La ortofoto da el sitio y la copa, no siempre la especie: [x, z, especie, alto] de lo que se ve en la calle.
const vistos=[[-1687.8,166.8,'naranjo',4.8]] // ficus de Molinàs; el alto es estimado
const casilla=(x,z)=>Math.floor(x/180+1e-6)+','+Math.floor(z/180+1e-6),ancho=(kind,r,h)=>Math.max(.45,Math.min(1.7,r/(copa[kind]*h)))
export function arbolado(cx,cz,small){
 const t=medido[casilla(cx,cz)]
 if(t===undefined)return
 const flores=buganvillas.filter(([x,z])=>casilla(x,z)===casilla(cx,cz))
 const lista=flores.map(([x,z,r,h])=>({x,z,h,r,kind:'buganvilla',width:ancho('buganvilla',r,h)}))
 for(let i=0,n=0;i<t.length;i+=7,n++){
   const v=k=>valor[t[i+k]],kind=especie[t[i+4]],h=v(5)/5,r=v(6)/10
   // En Eco van la mitad de las matas y tres de cada cuatro pinos pequeños.
   if(small&&(kind==='scrub'?n%2:r<1.7&&kind!=='cypress'&&n%4===1))continue
   const x=cx+(v(0)*64+v(1))*180/4096,z=cz+(v(2)*64+v(3))*180/4096
   // Donde se ve la flor no hay otra copa encima.
   if(flores.some(([u,w,a])=>Math.hypot(x-u,z-w)<Math.max(a,r*.8)))continue
   const visto=vistos.find(([u,w])=>Math.hypot(x-u,z-w)<.5)
   if(visto){lista.push({x,z,h:visto[3],r,kind:visto[2],width:ancho(visto[2],r,visto[3])});continue}
   lista.push({x,z,h,r,kind,width:ancho(kind,r,h)})
 }
 return lista
}
export const casillasMedidas=()=>Object.keys(medido)
