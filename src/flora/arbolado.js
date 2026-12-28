import montornes from './plantado/montornes.js'
import parreta from './plantado/parreta.js'
import palmes from './plantado/palmes.js'
import refugi from './plantado/refugi.js'
import bartola from './plantado/bartola.js'
import montemolino from './plantado/montemolino.js'
import termalisme from './plantado/termalisme.js'
import heliopolis from './plantado/heliopolis.js'
import buganvillas from './plantado/buganvillas.js'
import {palmeras} from './plantado/palmeras.js'
import {arboles as parque} from './plantado/parque.js'
import {arboles as abril} from './plantado/abril.js'
import {arboles as alameda} from './plantado/alameda.js'

// Árboles medidos uno a uno en la ortofoto, por casillas de 180 m. Donde los hay,
// la ciudad no planta al azar.
const B='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',valor=Object.fromEntries([...B].map((c,i)=>[c,i]))
const especie=['pine','orchard','scrub','naranjo','naranjo','cypress']
// Radio de la copa del modelo cuando mide un metro de alto y uno de ancho.
const copa={pine:.52,orchard:.72,scrub:.9,naranjo:.9,cypress:.2,buganvilla:.9}
const medido=Object.assign({},montornes,parreta,palmes,refugi,bartola,montemolino,termalisme,heliopolis)
// La ortofoto da el sitio y la copa, no siempre la especie: [x, z, especie, alto, copa] de lo que se ve en la calle.
const vistos=[
 [-1687.8,166.8,'naranjo',4.8], // ficus de Molinàs; el alto es estimado
 [-467.2,2079.2,'orchard',7.4,3.6],[-463.2,2076.8,'naranjo',3.4,1.9], // falso pimentero de Moncofa, hasta el suelo
 [-522.2,2390.8,'naranjo',2.6,1.7] // mata redonda junto a las palmeras de Borriol
]
// La copa del pino se midió corta: en catorce ventanas de 110 m de las urbanizaciones, los
// árboles tapaban seis décimas partes de lo verde de la ortofoto. Con esto llegan a ocho.
const COPA_PINO=1.3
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
   if(visto){const [,,k,alto,c=r]=visto;lista.push({x,z,h:alto,r:c,kind:k,width:ancho(k,c,alto)});continue}
   if(palmeras.some(([u,w])=>Math.hypot(x-u,z-w)<2.2))continue
   lista.push({x,z,h,r,kind,width:ancho(kind,kind==='pine'?r*COPA_PINO:r,h)})
 }
 return lista
}
// Plantas que se ven desde la calle y no salen en el arbolado medido: [x, z, especie, alto, copa].
const sueltas=[
 ...parque.map(([x,z,r])=>[x,z,'naranjo',+(1.3+r).toFixed(1),r]),
 ...abril,...alameda,
 [-3092.2,2545.4,'cypress',7.5,1.2], // ciprés de Margallons, enfrente del depósito
 [474.3,3912.2,'naranjo',3.8,2.7],[483.1,3911.2,'naranjo',3.5,2.5], // adelfas de Mestre Penella
 // Ladera de matorral cerrado en la calle del convento.
 [-4611.6,631.5,'scrub',1.7,1.5],[-4607.7,632.3,'scrub',2.8,1.9],[-4603.8,633.1,'scrub',2.4,1.7],[-4600.3,631.1,'scrub',2,1.5],[-4596.7,631.8,'scrub',1.7,1.9],[-4592.6,632.5,'scrub',2.8,1.7],[-4588.9,630.1,'scrub',2.4,1.5],[-4584.9,629.8,'scrub',2,1.9],[-4581.2,629.7,'scrub',1.7,1.7],[-4578.1,626.9,'scrub',2.8,1.5],[-4573.8,626.6,'scrub',2.4,1.9],[-4569.9,625.2,'scrub',2,1.7],[-4567.5,621.7,'scrub',1.7,1.5],[-4564,620.5,'scrub',2.8,1.9],[-4560.5,619.4,'scrub',2.4,1.7],[-4558.4,615.9,'scrub',2,1.5]
]
export const matasSueltas=(cx,cz)=>sueltas.filter(([x,z])=>casilla(x,z)===casilla(cx,cz)).map(([x,z,kind,h,r])=>({x,z,h,r,kind,width:ancho(kind,r,h)}))
export const casillasMedidas=()=>Object.keys(medido)
