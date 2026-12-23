import {tube} from '../../art.js'
import {move,yaw} from '../../geo.js'
import {playground} from '../../corts.js'
import {footprint,offset} from '../../ratlla.js'

// Plaza de la CP 5855, entre Remolins, la Corte y el barranco. Contornos de
// la ortofoto PNOA de julio de 2024. Bancos, árboles y modelo de cada juego,
// estimados.
const paseo=[[-227,105.7],[-221.2,106.1],[-229.8,151.8],[-237.3,158.4]]
const poniente=[[-234.9,105.3],[-227.3,105.7],[-237.6,158.4],[-244.4,160.8]]
const levante=[[-220.9,106.1],[-215.6,106.5],[-223.4,152.2],[-229.5,151.8]]
const franja=[[-215.4,106.5],[-211.6,106.8],[-219.4,152.5],[-223.2,152.2]]
const juegos=[[-225.5,124.8],[-218.6,124.8],[-221.2,140.4],[-227.6,139.6]]
const remate=[[-229.8,151.8],[-219.4,152.5],[-221,155.3],[-244.4,163.7],[-244.4,160.8],[-237.3,158.4]]
const piezas=[['slide',[-222.4,128],2.95],['spring',[-222.1,132],.4],['spring',[-224.3,136.4],1.3]]
const rumbo=yaw([-224.1,106],[-233.5,155])

// Cada juego ocupa su huella: no se atraviesa en bici ni a pie.
const huella=([tipo,p,a])=>footprint([...p,a],...tipo==='slide'?[3.1,1.04]:[2.2,.64])
export const juegosPlaza=piezas.map(huella)

export function mobiliarioPlaza({add}){
 // Bancos al borde del paseo, mirando hacia él.
 for(const [t,k] of [[.18,-1],[.43,-1],[.68,-1],[.32,1],[.86,1]]){
   const [a,b]=k<0?[paseo[0],paseo[3]]:[paseo[1],paseo[2]]
   add('bench',move([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],rumbo,0,k<0?-.45:.45),rumbo,k)
 }
 for(const p of [[-217.6,113.5],[-217.4,124],[-220,137],[-222.6,150],[-229,143.5]])add('lamp',p,rumbo,-1)
 // El árbol grande da sombra a los juegos. Los demás son jóvenes.
 add('tree',[-222.3,118.4],0,'plane')
 for(const p of [[-219,109.5],[-226.6,146.8],[-231.2,109.5],[-232.6,116],[-233.8,122.5],[-235,129.5],[-236.6,138],[-238.4,147],[-240.6,156]])add('tree',p,0,'small')
}

export function plaza({height,paving,batch}){
 const suelo=(p,h)=>[p[0],height(...p)+h,p[1]]
 const entre=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
 // Malla de cuatro lados que sigue la pendiente.
 const manto=([a,b,c,d],n,m,h,color)=>{
   const en=(i,j)=>suelo(entre(entre(a,d,i/n),entre(b,c,i/n),j/m),h)
   for(let i=0;i<n;i++)for(let j=0;j<m;j++)paving.quad(en(i,j),en(i,j+1),en(i+1,j+1),en(i+1,j),color)
 }
 const borde=(p,color='#d9d4c6')=>p.forEach((a,i)=>{
   const b=p[(i+1)%p.length],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/6),r=yaw(a,b)
   for(let j=0;j<n;j++){
     const u=entre(a,b,j/n),v=entre(a,b,(j+1)/n)
     paving.quad(suelo(u,.03),suelo(v,.03),suelo(v,.12),suelo(u,.12),color)
     paving.quad(suelo(u,.12),suelo(v,.12),suelo(move(v,r,0,.14),.12),suelo(move(u,r,0,.14),.12),color)
   }
 })
 manto(poniente,14,2,.07,'#8b9660')
 manto(levante,12,2,.07,'#8b9660')
 manto(franja,12,1,.09,'#5f7f45')
 manto(paseo,14,2,.075,'#d8cfc2')
 for(const p of [poniente,levante])borde(p)
 manto(juegos,4,2,.1,'#8f4a43')
 borde(juegos,'#c9c4b8')
 const [a,b,c,d,e,f]=remate
 manto([f,b,c,d],3,5,.06,'#d9c3b4')
 for(const t of [[a,b,f],[d,e,f]])paving.tri(...t.map(p=>suelo(p,.06)),'#d9c3b4')
 const local=(p,g,color,x,z,y,w,h,l,ry=0,rx=0,rz=0)=>{
   const [u,v,a]=offset(p,x,z)
   batch.add(g,color,u,height(p[0],p[1])+.1+y,v,w,h,l,a+ry,rx,rz)
 }
 for(const [tipo,p,giro] of piezas){
   // Los dos círculos claros de la ortofoto.
   if(tipo==='spring')batch.add(tube,'#c9b3a6',p[0],height(...p)+.1,p[1],1.35,.03,1.35)
   playground({local},[...p,giro],tipo,{rail:'#d0483c'})
 }
}
